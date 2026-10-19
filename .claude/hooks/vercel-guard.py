#!/usr/bin/env python3
"""Ekusid PreToolUse guard (Claude Code, Bash tool only).

Asks the user before any command that could change the Vercel production site,
project settings, env vars, domains, or the guard configuration itself.
It never approves anything: it only returns "ask" (or stays silent so the
normal permission flow continues). Fails toward "ask" on any internal error.
Pattern matching is best-effort and cannot see inside scripts or obfuscated
commands; see docs/deploy-runbook.md and CLAUDE.md section 13.
"""
import json
import re
import sys


def ask(why):
    print(json.dumps({
        "hookSpecificOutput": {
            "hookEventName": "PreToolUse",
            "permissionDecision": "ask",
            "permissionDecisionReason": (
                f"Ekusid guard: {why}. "
                "本番・Vercel設定に影響し得る操作です。ユーザーの明示承認が必要です。"
            ),
        }
    }, ensure_ascii=False))
    sys.exit(0)


def main():
    try:
        data = json.load(sys.stdin)
    except Exception:
        ask("hook input could not be parsed")
    if not isinstance(data, dict) or data.get("tool_name") != "Bash":
        sys.exit(0)
    cmd = (data.get("tool_input") or {}).get("command", "")
    if not isinstance(cmd, str):
        ask("unexpected command format")

    # Boundary before a command word: start, whitespace, ; & | ( ) ` quotes, = or /
    tok = r"""(?:^|[\s;&|()`'"=/])"""
    # Read-only vercel subcommands that are not prompted.
    readonly = r"(?:inspect|ls|list|whoami|help|logs|--help|-h|--version|-v|project\s+(?:inspect|ls|list))"

    rules = [
        # vercel / vc CLI, anything except the read-only subcommands above.
        # Also catches bare `vercel` (implicit deploy), `vercel --prod`, `--prebuilt`.
        (rf"{tok}(?:vercel|vc)(?=\s|$|['\"`;&|)])(?!\s+{readonly}(?:\s|$|['\"`;&|)]))",
         "Vercel CLI command (not a read-only subcommand)"),
        (rf"{tok}(?:npx|bunx|pnpx|pnpm\s+(?:dlx|exec)|yarn\s+dlx|npm\s+exec)\s+(?:(?:-y|--yes|-p|--package(?:=|\s+)\S+)\s+)*vercel",
         "vercel via npx/bunx/pnpm dlx/npm exec"),
        (r"vercel/(?:dist|bin)/|node_modules/\.bin/vercel|/vercel/cli/",
         "Vercel CLI entry point invoked directly"),
        (r"api\.vercel\.com|vercel\.com/api",
         "direct call to the Vercel REST API"),
        (r"\bVERCEL_(?:ORG_ID|PROJECT_ID|TOKEN|TEAM_ID)\b|--token\b",
         "Vercel credential / project-link variable"),
        (rf"""(?:^|[\s;&|()`'"=/])\.vercel(?:/|\s|$|['"`;&|)])""",
         "touching a .vercel project-link directory"),
        (r"deploy[\w.\-]*\.(?:sh|bash|zsh|py|mjs|cjs|js|ts)\b|(?:^|[\s;&|(])\./deploy|npm\s+run\s+deploy|(?:yarn|pnpm)\s+deploy",
         "a deploy script"),
        # Changing the guard itself.
        (r"\.claude/(?:settings(?:\.local)?\.json|hooks/)",
         "touching Claude Code project settings or the guard hook"),
    ]
    for rx, why in rules:
        try:
            if re.search(rx, cmd):
                ask(why)
        except re.error:
            ask("guard pattern error")
    sys.exit(0)


try:
    main()
except SystemExit:
    raise
except Exception:
    ask("guard hook internal error")
