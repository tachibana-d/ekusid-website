from reportlab.lib.colors import HexColor, white
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas
from reportlab.lib.units import mm
from reportlab.graphics.shapes import Drawing
from reportlab.graphics.barcode.qr import QrCodeWidget
from reportlab.graphics import renderPDF
from reportlab.pdfbase.pdfmetrics import stringWidth
from reportlab.lib.utils import ImageReader
import os


OUT = "output/pdf/ekusid-company-profile.pdf"
W, H = A4
NAVY = HexColor("#0F2747")
NAVY_LIGHT = HexColor("#1A3A6B")
EMERALD = HexColor("#12B886")
INK = HexColor("#222222")
MUTED = HexColor("#667085")
LINE = HexColor("#DDE4EA")
PALE = HexColor("#F7F9FB")


FONT = "EkusidJapanese"
pdfmetrics.registerFont(TTFont(FONT, "/System/Library/Fonts/Supplemental/Arial Unicode.ttf"))
QR_IMAGE = os.path.join(os.path.dirname(os.path.dirname(__file__)), "会社HP_QRコード.png")


def wrap_text(text, font, size, max_width):
    lines = []
    current = ""
    for ch in text:
        if ch == "\n":
            lines.append(current)
            current = ""
            continue
        trial = current + ch
        if current and stringWidth(trial, font, size) > max_width:
            lines.append(current)
            current = ch
        else:
            current = trial
    if current:
        lines.append(current)
    return lines


def draw_wrapped(c, text, x, y, width, font=FONT, size=10, leading=18, color=INK):
    c.setFont(font, size)
    c.setFillColor(color)
    lines = []
    for para in text.split("\n"):
        lines.extend(wrap_text(para, font, size, width) or [""])
    for line in lines:
        c.drawString(x, y, line)
        y -= leading
    return y


def draw_section_label(c, label, x, y):
    c.setFillColor(EMERALD)
    c.setFont(FONT, 8.5)
    c.drawString(x, y, label.upper())
    c.setStrokeColor(EMERALD)
    c.setLineWidth(1.2)
    c.line(x, y - 8, x + 28, y - 8)


def draw_logo(c, x, y, inverse=False):
    fg = white if inverse else NAVY
    c.setFillColor(EMERALD)
    c.circle(x + 4, y + 6, 4, fill=1, stroke=0)
    c.setFillColor(fg)
    c.setFont(FONT, 18)
    c.drawString(x + 14, y, "Ekusid")


def draw_qr(c, x, y, size):
    c.drawImage(ImageReader(QR_IMAGE), x, y, width=size, height=size, mask='auto')


def page_one(c):
    c.setFillColor(white)
    c.rect(0, 0, W, H, fill=1, stroke=0)
    c.setFillColor(NAVY)
    c.rect(0, H - 150, W, 150, fill=1, stroke=0)
    c.setFillColor(EMERALD)
    c.rect(0, H - 150, 8, 150, fill=1, stroke=0)

    draw_logo(c, 52, H - 58, inverse=True)
    c.setFillColor(white)
    c.setFont(FONT, 9)
    c.drawRightString(W - 52, H - 49, "COMPANY PROFILE  /  2026")
    c.setFont(FONT, 25)
    c.drawString(52, H - 104, "株式会社Ekusid")
    c.setFont(FONT, 10)
    c.setFillColor(HexColor("#B9C8D8"))
    c.drawString(54, H - 124, "Ekusid Inc.")

    draw_section_label(c, "About Us / 私たちについて", 52, H - 195)
    c.setFillColor(NAVY)
    c.setFont(FONT, 21)
    c.drawString(52, H - 236, "「ITを導入する」から、「ITを成果につなげる」へ。")
    about = (
        "株式会社Ekusidは、不動産会社向けCode X導入・活用コンサルティングを行います。\n"
        "不動産の現場を理解したうえで、集客から契約までの業務にCode X・AIを組み込みます。\n"
        "現場の業務フローを理解したうえで、企業ごとに必要な仕組みを設計・構築。"
        "導入だけでなく、運用・定着まで一貫して伴走します。\n"
        "AI / ITを導入すること自体を目的とせず、業務効率化によって生まれた時間を、"
        "顧客対応や営業活動など、人だからこそ価値を生み出せる仕事に使える環境をつくります。"
    )
    y = draw_wrapped(c, about, 52, H - 278, W - 104, size=10.5, leading=20, color=MUTED)

    top = y - 10
    c.setFillColor(PALE)
    c.roundRect(52, top - 205, W - 104, 205, 12, fill=1, stroke=0)
    c.setFillColor(NAVY)
    c.setFont(FONT, 12)
    c.drawString(72, top - 30, "Ekusidの考え方")
    c.setStrokeColor(LINE)
    c.setLineWidth(0.7)
    c.line(72, top - 43, W - 72, top - 43)
    items = [
        ("01", "現場を理解する", "不動産業務の流れと課題を、現場の言葉で整理します。"),
        ("02", "導入まで伴走する", "提案だけで終わらず、導入・構築・運用・定着まで支援します。"),
        ("03", "人が本来の仕事に集中する", "ITを手段として、顧客対応と事業成長に使える時間をつくります。"),
    ]
    row_y = top - 73
    for num, title, body in items:
        c.setFillColor(EMERALD)
        c.setFont(FONT, 10)
        c.drawString(72, row_y, num)
        c.setFillColor(NAVY)
        c.setFont(FONT, 11)
        c.drawString(105, row_y, title)
        draw_wrapped(c, body, 105, row_y - 19, W - 177, size=8.8, leading=14, color=MUTED)
        row_y -= 48

    bottom = 65
    c.setStrokeColor(LINE)
    c.line(52, bottom + 26, W - 52, bottom + 26)
    c.setFillColor(MUTED)
    c.setFont(FONT, 8.5)
    c.drawString(52, bottom + 8, "不動産業界の知見とIT技術を融合し、企業ごとの改善を共に進めます。")
    c.setFillColor(EMERALD)
    c.setFont(FONT, 9)
    c.drawRightString(W - 52, bottom + 8, "01  /  02")
    c.showPage()


def page_two(c):
    c.setFillColor(white)
    c.rect(0, 0, W, H, fill=1, stroke=0)
    draw_logo(c, 52, H - 53)
    c.setFillColor(MUTED)
    c.setFont(FONT, 8.5)
    c.drawRightString(W - 52, H - 45, "SERVICE  /  COMPANY PROFILE")
    c.setStrokeColor(LINE)
    c.line(52, H - 78, W - 52, H - 78)

    draw_section_label(c, "Service / 事業内容", 52, H - 112)
    c.setFillColor(NAVY)
    c.setFont(FONT, 20)
    c.setFillColor(EMERALD)
    c.setFont(FONT, 10)
    c.drawString(52, H - 144, "不動産会社向け Code X導入・活用コンサルティング")
    c.setFillColor(NAVY)
    c.setFont(FONT, 20)
    c.drawString(52, H - 173, "不動産業務に、Code Xを組み込む。")
    c.setFillColor(MUTED)
    c.setFont(FONT, 9.5)
    c.drawString(52, H - 196, "課題整理 → 設計 → 導入・構築 → 研修・運用定着 → 改善まで伴走します。")

    cards_top = H - 228
    card_gap = 18
    card_w = (W - 104 - card_gap) / 2
    card_h = 232
    cards = [
        (52, NAVY, "01", "業務効率化 / Code X導入支援", "日々の業務にCode X・AIを組み込み、現場の時間を取り戻します。", ["メール / 問い合わせ対応", "顧客条件に応じた物件提案", "初期費用概算書の作成", "物件情報の入力 / 掲載", "契約書類の作成支援", "社内情報の整理 / 検索"]),
        (52 + card_w + card_gap, EMERALD, "02", "集客 / マーケティング支援", "広告・SNS・サイトから問い合わせ後の顧客対応まで整えます。", ["SNS運用 / 情報発信設計", "ホームページ / LP制作", "Google / Meta広告", "AIを活用した集客施策", "営業活動の業務改善", "問い合わせ後の対応設計"]),
    ]
    for x, color, num, title, lead, bullets in cards:
        c.setFillColor(PALE)
        c.roundRect(x, cards_top - card_h, card_w, card_h, 12, fill=1, stroke=0)
        c.setFillColor(color)
        c.roundRect(x, cards_top - 46, card_w, 46, 12, fill=1, stroke=0)
        c.rect(x, cards_top - 46, card_w, 12, fill=1, stroke=0)
        c.setFillColor(white)
        c.setFont(FONT, 10)
        c.drawString(x + 18, cards_top - 29, num)
        c.setFont(FONT, 12)
        c.drawString(x + 52, cards_top - 29, title)
        draw_wrapped(c, lead, x + 18, cards_top - 72, card_w - 36, size=9.2, leading=16, color=NAVY)
        by = cards_top - 119
        for b in bullets:
            c.setFillColor(EMERALD if color == NAVY else NAVY)
            c.circle(x + 22, by + 3, 2.2, fill=1, stroke=0)
            c.setFillColor(MUTED)
            c.setFont(FONT, 7.8)
            c.drawString(x + 31, by, b)
            by -= 19

    company_y = cards_top - card_h - 38
    draw_section_label(c, "Company Profile / 会社情報", 52, company_y)
    c.setFillColor(NAVY)
    c.setFont(FONT, 19)
    c.drawString(52, company_y - 35, "会社情報")
    rows = [
        ("会社名", "株式会社Ekusid"),
        ("英文表記", "Ekusid Inc."),
        ("代表者", "代表取締役　橘 大輔"),
        ("所在地", "神奈川県横浜市中区"),
        ("設立", "2026年10月23日"),
        ("資本金", "1,000,000円"),
        ("事業内容", "不動産会社向けCode X導入・活用コンサルティング"),
        ("Webサイト", "https://ekusid.com/"),
    ]
    table_top = company_y - 60
    row_h = 21
    label_w = 84
    for i, (label, value) in enumerate(rows):
        yy = table_top - i * row_h
        c.setStrokeColor(LINE)
        c.setLineWidth(0.55)
        c.line(52, yy - 6, W - 52, yy - 6)
        c.setFillColor(MUTED)
        c.setFont(FONT, 8.3)
        c.drawString(52, yy, label)
        c.setFillColor(NAVY)
        c.setFont(FONT, 9)
        c.drawString(52 + label_w, yy, value)

    footer_y = 74
    c.setStrokeColor(LINE)
    c.line(52, footer_y + 30, W - 52, footer_y + 30)
    c.setFillColor(NAVY)
    c.setFont(FONT, 10)
    c.drawString(52, footer_y + 10, "「ITを導入する」から、「ITを成果につなげる」へ。")
    c.setFillColor(MUTED)
    c.setFont(FONT, 8.5)
    c.drawString(52, footer_y - 7, "お問い合わせ・詳細情報")
    c.setFillColor(NAVY)
    c.setFont(FONT, 9)
    c.drawString(52, footer_y - 23, "https://ekusid.com/")
    draw_qr(c, W - 132, footer_y - 25, 54)
    c.saveState()
    c.setFillColor(MUTED)
    c.setFont(FONT, 6.8)
    c.drawCentredString(W - 102, footer_y - 31, "Scan to visit")
    c.restoreState()
    c.showPage()


def main():
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    c = canvas.Canvas(OUT, pagesize=A4)
    c.setTitle("株式会社Ekusid 会社概要")
    c.setAuthor("株式会社Ekusid")
    page_one(c)
    page_two(c)
    c.save()
    print(OUT)


if __name__ == "__main__":
    main()
