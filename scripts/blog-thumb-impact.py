#!/usr/bin/env python3
"""Compose a high-impact, YouTube-style blog thumbnail (1200x800).

Style: full-bleed photo with boosted saturation and a vignette, and a huge
bold catch title with a yellow gradient fill, thick black stroke, white
outer outline and a warm red glow. Text is drawn with a real font here,
never rendered inside a generated image.

Usage:
  python3 scripts/blog-thumb-impact.py --photo public/blog/photo-<slug>.webp \
      --title "会議メモの整理は\nAIに任せる" --out public/blog/<slug>.webp
"""
import argparse

from PIL import Image, ImageChops, ImageDraw, ImageEnhance, ImageFilter, ImageFont

W, H = 1200, 800
DEFAULT_FONT = "/home/hatch/workspace/instagram/fonts/NotoSansCJKjp-Bold.otf"


def cover_crop(img: Image.Image) -> Image.Image:
    img = img.convert("RGB")
    scale = max(W / img.width, H / img.height)
    img = img.resize((round(img.width * scale), round(img.height * scale)), Image.LANCZOS)
    x = (img.width - W) // 2
    y = (img.height - H) // 2
    return img.crop((x, y, x + W, y + H))


def grade(img: Image.Image) -> Image.Image:
    img = ImageEnhance.Color(img).enhance(1.18)
    img = ImageEnhance.Contrast(img).enhance(1.06)
    # vignette
    vig = Image.new("L", (W, H), 0)
    d = ImageDraw.Draw(vig)
    d.ellipse((-W * 0.25, -H * 0.35, W * 1.25, H * 1.35), fill=255)
    vig = vig.filter(ImageFilter.GaussianBlur(180))
    dark = ImageEnhance.Brightness(img).enhance(0.55)
    return Image.composite(img, dark, vig)


def text_mask(lines, font, line_h, origin):
    mask = Image.new("L", (W, H), 0)
    d = ImageDraw.Draw(mask)
    x, y = origin
    for line in lines:
        d.text((x, y), line, font=font, fill=255)
        y += line_h
    return mask


def dilate(mask: Image.Image, px: int) -> Image.Image:
    if px <= 0:
        return mask
    return mask.filter(ImageFilter.MaxFilter(px * 2 + 1))


def yellow_gradient() -> Image.Image:
    # Yellow all the way down (bright lemon -> golden yellow), matching the
    # reference style the user approved; no orange at the bottom.
    grad = Image.new("RGB", (1, H))
    top = (255, 247, 0)      # bright lemon yellow
    bottom = (255, 183, 0)   # golden yellow
    for y in range(H):
        t = y / H
        grad.putpixel((0, y), tuple(round(top[i] + (bottom[i] - top[i]) * t) for i in range(3)))
    return grad.resize((W, H))


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--photo", required=True)
    ap.add_argument("--title", required=True, help="Catch title; use \\n for line breaks")
    ap.add_argument("--out", required=True)
    ap.add_argument("--font", default=DEFAULT_FONT)
    args = ap.parse_args()

    img = grade(cover_crop(Image.open(args.photo))).convert("RGBA")
    lines = args.title.split("\n")

    # Fit the largest font that keeps every line within the frame.
    probe = ImageDraw.Draw(Image.new("RGB", (1, 1)))
    size = 150
    while size > 60:
        font = ImageFont.truetype(args.font, size)
        if max(probe.textlength(line, font=font) for line in lines) <= W - 110:
            break
        size -= 6
    font = ImageFont.truetype(args.font, size)
    line_h = int(size * 1.18)
    total_h = line_h * len(lines)
    origin = (48, H - 44 - total_h)

    mask = text_mask(lines, font, line_h, origin)
    stroke = max(6, size // 11)
    outer = max(4, size // 22)

    # warm red glow behind the text block
    glow = dilate(mask, stroke + outer + 10).filter(ImageFilter.GaussianBlur(28))
    red = Image.new("RGBA", (W, H), (255, 40, 0, 255))
    img.paste(Image.alpha_composite(img, Image.composite(red, Image.new("RGBA", (W, H), (0, 0, 0, 0)), glow)), (0, 0))

    base = img
    # white outer outline
    white = Image.new("RGBA", (W, H), (255, 255, 255, 255))
    base = Image.composite(white, base, dilate(mask, stroke + outer))
    # black stroke
    black = Image.new("RGBA", (W, H), (10, 10, 10, 255))
    base = Image.composite(black, base, dilate(mask, stroke))
    # yellow gradient fill
    grad = yellow_gradient().convert("RGBA")
    base = Image.composite(grad, base, mask)
    # glossy sheen across the upper part of the glyphs
    sheen_alpha = Image.new("L", (1, H))
    for y in range(H):
        t = y / H
        sheen_alpha.putpixel((0, y), int(90 * max(0.0, 1.0 - t / 0.55)))
    sheen = Image.new("RGBA", (W, H), (255, 255, 255, 255))
    base = Image.composite(sheen, base, ImageChops.multiply(mask, sheen_alpha.resize((W, H))))

    base.convert("RGB").save(args.out, "WEBP", quality=88)
    print(f"wrote {args.out} (font {size}px)")


if __name__ == "__main__":
    main()
