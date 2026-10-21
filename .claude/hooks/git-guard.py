#!/usr/bin/env python3
"""Ekusid PreToolUse guard for `git push` (Claude Code, Bash tool only).

Decision-only: parses the command text, never executes anything.
  * dangerous push (force, mirror, delete, prune, --all, --tags, wildcard /
    force / delete refspecs, refs/codex/*)            -> deny
  * any other `git push`                              -> ask (human approval)
  * push-like command that cannot be parsed          -> ask (never silently allowed)
  * everything else (git status/diff/log/fetch, ...)  -> no output (normal flow)
Independent of vercel-guard.py. Fails toward "ask" on internal errors when the
command mentions both git and push. The reason text never echoes the command.
Best-effort only: it cannot see inside scripts, aliases, or obfuscated commands.
"""
import json
import os
import re
import shlex
import sys

DANGEROUS_LONG = (
    "--force", "--force-with-lease", "--force-if-includes", "--mirror",
    "--delete", "--prune", "--all", "--tags", "--follow-tags",
)
SEPARATORS = {";", "&&", "||", "|", "&", "(", ")", ";;", "|&"}
WRAPPERS = {"env", "command", "nohup", "time", "sudo", "exec", "builtin", "nice",
            "xargs", "timeout", "stdbuf", "setsid", "caffeinate"}
SHELLS = {"bash", "sh", "zsh", "dash", "ksh"}
GIT_VALUE_OPTS = {"-C", "-c", "--git-dir", "--work-tree", "--namespace",
                  "--super-prefix", "--config-env"}
ASSIGN = re.compile(r"^[A-Za-z_][A-Za-z0-9_]*=")


def emit(decision, reason):
    print(json.dumps({
        "hookSpecificOutput": {
            "hookEventName": "PreToolUse",
            "permissionDecision": decision,
            "permissionDecisionReason": f"Ekusid git guard: {reason}",
        }
    }, ensure_ascii=False))
    sys.exit(0)


def tokenize(s):
    s = s.replace("`", ";").replace("\n", ";")
    lex = shlex.shlex(s, posix=True, punctuation_chars=True)
    lex.commenters = ""
    lex.whitespace_split = True
    return list(lex)


def segments(tokens):
    seg = []
    for t in tokens:
        if t in SEPARATORS or (t and set(t) <= set(";&|()")):
            if seg:
                yield seg
            seg = []
        else:
            seg.append(t)
    if seg:
        yield seg


def dangerous_arg(tok):
    """Return a short category if a push argument is dangerous, else None."""
    if tok.startswith("--"):
        name = tok[2:].split("=", 1)[0]
        if name.startswith("no-"):
            return None
        if len(name) >= 2 and any(d[2:].startswith(name) for d in DANGEROUS_LONG):
            return "force/mirror/delete/prune/--all/--tags push"
        return None
    if tok.startswith("-") and len(tok) > 1:
        letters = set(tok[1:])
        if "f" in letters or "d" in letters:
            return "short force/delete flag"
        return None
    if tok.startswith("+") or tok.startswith(":"):
        return "force or delete refspec"
    if "*" in tok:
        return "wildcard refspec (all refs)"
    if "refs/codex" in tok or "turn-diffs" in tok:
        return "push of local codex refs"
    if ":" in tok:
        dst = tok.split(":", 1)[1]
        if dst.startswith("refs/") and not dst.startswith("refs/heads/"):
            return "push to a non-branch ref"
    return None


def analyze_git(args):
    """args: tokens after the git executable. Returns (kind, why) or None."""
    i = 0
    while i < len(args):
        a = args[i]
        if a in GIT_VALUE_OPTS:
            if a == "-c" and i + 1 < len(args) and args[i + 1].startswith("alias."):
                return ("ask", "git -c alias may hide a push")
            i += 2
            continue
        if a.startswith("-"):
            i += 1
            continue
        break
    if i >= len(args):
        return None
    sub = args[i]
    if "$" in sub or "`" in sub:
        return ("ask", "git subcommand could not be resolved")
    if sub != "push":
        return None
    for tok in args[i + 1:]:
        why = dangerous_arg(tok)
        if why:
            return ("deny", why)
    return ("ask", "git push needs the user's approval")


def analyze_segment(seg, depth):
    i = 0
    while i < len(seg):
        t = seg[i]
        if ASSIGN.match(t):
            i += 1
            continue
        base = os.path.basename(t)
        if base in WRAPPERS:
            i += 1
            while i < len(seg) and (seg[i].startswith("-") or ASSIGN.match(seg[i])
                                    or re.fullmatch(r"[0-9.]+[smhd]?", seg[i])):
                i += 1
            continue
        break
    if i >= len(seg):
        return None
    base = os.path.basename(seg[i])
    if base == "git":
        return analyze_git(seg[i + 1:])
    if base in SHELLS:
        for j in range(i + 1, len(seg) - 1):
            if re.fullmatch(r"-[A-Za-z]*c[A-Za-z]*", seg[j]):
                return analyze_command(seg[j + 1], depth + 1)
        return None
    if base == "eval":
        return analyze_command(" ".join(seg[i + 1:]), depth + 1)
    return None


def worse(a, b):
    order = {None: 0, "ask": 1, "deny": 2}
    return a if order[a[0] if a else None] >= order[b[0] if b else None] else b


def analyze_command(cmd, depth=0):
    if depth > 3:
        return ("ask", "command nesting too deep to analyze")
    result = None
    toks = tokenize(cmd)
    for seg in segments(toks):
        result = worse(result, analyze_segment(seg, depth))
        for t in seg:  # command substitutions inside quoted words
            for inner in re.findall(r"\$\(([^()]*)\)", t):
                result = worse(result, analyze_command(inner, depth + 1))
    return result


def main():
    try:
        data = json.load(sys.stdin)
    except Exception:
        sys.exit(0)  # not our input; vercel-guard handles malformed input
    if not isinstance(data, dict) or data.get("tool_name") != "Bash":
        sys.exit(0)
    cmd = (data.get("tool_input") or {}).get("command", "")
    if not isinstance(cmd, str):
        emit("ask", "unexpected command format")
    mentions = re.search(r"\bgit\b", cmd) and re.search(r"\bpush\b", cmd)
    try:
        res = analyze_command(cmd)
    except Exception:
        if mentions:
            emit("ask", "git push-like command could not be analyzed")
        sys.exit(0)
    if res:
        emit(res[0], res[1])
    sys.exit(0)


try:
    main()
except SystemExit:
    raise
except Exception:
    emit("ask", "git guard internal error")
