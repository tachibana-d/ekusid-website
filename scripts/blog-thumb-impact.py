#!/usr/bin/env python3
"""Impact-style blog thumbnail compositor (YouTube-thumbnail look).

Draws a bold catch title over an illustration:
- yellow gradient fill by default (bright lemon -> golden yellow), glossy sheen
- accent markup in the title for emphasis (color and size contrast):
    {r:TEXT}   red gradient      {w:TEXT}  white gradient
    {!r:TEXT}  red and 1.3x size  {!y:TEXT} yellow and 1.3x size
- thick black stroke, thin white outer outline, warm red glow behind the text
Text is always drawn here with a real font, never rendered inside a
generated image.

Usage:
  python3 scripts/blog-thumb-impact.py --photo illust.webp \
      --title '物件紹介リール\n{!r:3つ}の工夫' --out public/blog/<slug>.webp
"""
import argparse
import re

from PIL import Image, ImageChops, ImageDraw, ImageEnhance, ImageFilter, ImageFont

W, H = 1200, 800
FONT = "/home/hatch/workspace/instagram/fonts/NotoSansJP-Variable.ttf"


def load_font(size: int) -> ImageFont.FreeTypeFont:
    # Noto Sans JP variable font pinned to Black (900), the heaviest weight,
    # to match the ultra-bold look of the reference thumbnails.
    font = ImageFont.truetype(FONT, size)
    font.set_variation_by_axes([900])
    return font

SEG_RE = re.compile(r"\{(!?)([ryw]):([^}]*)\}")

GRADIENTS = {
    "y": ((255, 247, 0), (255, 183, 0)),     # bright lemon -> golden yellow
    "r": ((255, 96, 76), (206, 0, 0)),       # bright red -> deep red
    "w": ((255, 255, 255), (198, 210, 226)), # white -> silver
}


def parse_line(line: str):
    segs, pos = [], 0
    for m in SEG_RE.finditer(line):
        if m.start() > pos:
            segs.append((line[pos:m.start()], "y", 1.0))
        segs.append((m.group(3), m.group(2), 1.3 if m.group(1) == "!" else 1.0))
        pos = m.end()
    if pos < len(line):
        segs.append((line[pos:], "y", 1.0))
    return segs or [(line, "y", 1.0)]


def gradient_image(color: str) -> Image.Image:
    top, bottom = GRADIENTS[color]
    grad = Image.new("RGB", (1, H))
    for y in range(H):
        t = y / H
        grad.putpixel((0, y), tuple(round(top[i] + (bottom[i] - top[i]) * t) for i in range(3)))
    return grad.resize((W, H)).convert("RGBA")


def dilate(mask: Image.Image, px: int) -> Image.Image:
    return mask.filter(ImageFilter.MaxFilter(2 * px + 1))


def draw_text_block(base: Image.Image, lines: list[str]) -> None:
    parsed = [parse_line(line) for line in lines]
    probe = ImageDraw.Draw(base)
    size = 150
    while size > 40:
        layout = []  # per line: [(text, color, font, width)], line height
        fits = True
        total_h = 0.0
        for segs in parsed:
            parts = []
            line_w, line_h = 0.0, 0.0
            for text, color, scale in segs:
                font = load_font(round(size * scale))
                w = probe.textlength(text, font=font)
                parts.append((text, color, font, w))
                line_w += w
                line_h = max(line_h, size * scale)
            layout.append((parts, line_w, line_h))
            total_h += line_h * 1.14
            if line_w > W - 64:
                fits = False
        if fits and total_h <= H * 0.66:
            break
        size -= 6

    # Lay out segment masks, baseline-aligned per line.
    seg_masks = []  # (mask, color)
    union = Image.new("L", (W, H), 0)
    y = H - total_h - 30
    for parts, line_w, line_h in layout:
        x = (W - line_w) / 2
        baseline = y + line_h
        for text, color, font, w in parts:
            m = Image.new("L", (W, H), 0)
            ImageDraw.Draw(m).text((x, baseline), text, font=font, fill=255, anchor="ls")
            m = dilate(m, 2)  # slight emboldening on top of the Black weight
            seg_masks.append((m, color))
            union = ImageChops.lighter(union, m)
            x += w
        y += line_h * 1.14

    # warm red glow
    glow_mask = dilate(union, 26).filter(ImageFilter.GaussianBlur(30))
    glow = Image.new("RGBA", (W, H), (255, 30, 0, 255))
    base.paste(Image.alpha_composite(base, Image.composite(glow, Image.new("RGBA", (W, H), (0, 0, 0, 0)), glow_mask)), (0, 0))
    # white outer outline, then black stroke
    white = Image.new("RGBA", (W, H), (255, 255, 255, 255))
    base.paste(Image.alpha_composite(base, Image.composite(white, Image.new("RGBA", (W, H), (0, 0, 0, 0)), dilate(union, 13))), (0, 0))
    black = Image.new("RGBA", (W, H), (10, 10, 10, 255))
    base.paste(Image.alpha_composite(base, Image.composite(black, Image.new("RGBA", (W, H), (0, 0, 0, 0)), dilate(union, 9))), (0, 0))
    # per-segment gradient fills
    grads = {}
    for m, color in seg_masks:
        if color not in grads:
            grads[color] = gradient_image(color)
        base.paste(Image.alpha_composite(base, Image.composite(grads[color], Image.new("RGBA", (W, H), (0, 0, 0, 0)), m)), (0, 0))
    # glossy sheen across the upper part of the glyphs
    sheen_alpha = Image.new("L", (1, H))
    for yy in range(H):
        t = yy / H
        sheen_alpha.putpixel((0, yy), int(90 * max(0.0, 1.0 - t / 0.55)))
    sheen = Image.new("RGBA", (W, H), (255, 255, 255, 255))
    base.paste(Image.alpha_composite(base, Image.composite(sheen, Image.new("RGBA", (W, H), (0, 0, 0, 0)), ImageChops.multiply(union, sheen_alpha.resize((W, H))))), (0, 0))


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--photo", required=True)
    ap.add_argument("--title", required=True, help="catch copy; \\n for line breaks; {r:..} {!r:..} {w:..} for accents")
    ap.add_argument("--out", required=True)
    args = ap.parse_args()

    img = Image.open(args.photo).convert("RGB")
    # cover-fit to 1200x800
    scale = max(W / img.width, H / img.height)
    img = img.resize((round(img.width * scale), round(img.height * scale)), Image.LANCZOS)
    left = (img.width - W) // 2
    top = (img.height - H) // 2
    img = img.crop((left, top, left + W, top + H))
    img = ImageEnhance.Color(img).enhance(1.18)
    img = ImageEnhance.Contrast(img).enhance(1.06)
    # vignette
    vig = Image.new("L", (W, H), 0)
    vd = ImageDraw.Draw(vig)
    vd.ellipse((-W * 0.35, -H * 0.35, W * 1.35, H * 1.35), fill=255)
    vig = vig.filter(ImageFilter.GaussianBlur(180))
    img = Image.composite(img, ImageEnhance.Brightness(img).enhance(0.72), vig)

    base = img.convert("RGBA")
    draw_text_block(base, args.title.split("\n"))
    base.convert("RGB").save(args.out, "WEBP", quality=88)
    print(f"wrote {args.out}")


if __name__ == "__main__":
    main()
