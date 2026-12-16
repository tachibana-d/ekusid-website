from io import BytesIO
from pathlib import Path

from pypdf import PdfReader, PdfWriter
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas


SRC = Path('/Users/tachibanadaisuke/Downloads/創業 (1).pdf')
OUT = Path('/Users/tachibanadaisuke/works/ekusid/output/pdf/ekusid-創業再挑戦計画書_記入案.pdf')
OUT.parent.mkdir(parents=True, exist_ok=True)

PAGE_W, PAGE_H = 595.2, 841.68
FONT = '/System/Library/Fonts/Supplemental/AppleGothic.ttf'
pdfmetrics.registerFont(TTFont('AppleGothic', FONT))


def make_overlay(page_no: int) -> bytes:
    buf = BytesIO()
    c = canvas.Canvas(buf, pagesize=(PAGE_W, PAGE_H))
    c.setFillColorRGB(0.08, 0.08, 0.08)
    c.setFont('AppleGothic', 8.5)

    def t(x, top, text, size=8.5, color=(0.08, 0.08, 0.08)):
        c.setFillColorRGB(*color)
        c.setFont('AppleGothic', size)
        c.drawString(x, PAGE_H - top, text)

    def tc(x, top, text, size=8.5, color=(0.08, 0.08, 0.08)):
        c.setFillColorRGB(*color)
        c.setFont('AppleGothic', size)
        c.drawCentredString(x, PAGE_H - top, text)

    def lines(x, top, values, size=8.2, leading=11):
        for i, value in enumerate(values):
            t(x, top + i * leading, value, size)

    if page_no == 1:
        # Header / applicant
        t(342, 113, '2026', 8)
        t(466, 113, '株式会社Ekusid', 8.5)
        t(466, 131, '橘 大輔', 8.5)

        # Business overview table
        t(156, 242, '株式会社', 8.5)
        t(252, 242, '不動産DXコンサルティング・Webマーケティング', 7.6)
        t(156, 276, '横浜市（予定）', 8.5)
        t(300, 294, '（予定）', 7.5)
        t(410, 294, '2026年', 8.5)
        t(156, 326, '法人設立予定', 8)
        t(252, 326, '2026年', 8.5)
        t(362, 359, 'DXコンサルティング、Webマーケティング', 7.6)
        t(362, 374, '（不動産会社向け業務改善・集客支援）', 7.6)
        t(156, 394, '100万円（予定）', 8.5)
        t(362, 394, '1名（代表者）', 8.5)
        t(156, 430, '宅地建物取引士、賃貸不動産経営管理士、2級FP技能士', 7.1)
        lines(156, 472, [
            '不動産業界で培った現場経験とIT技術を融合し、',
            '中小不動産会社の業務効率化・営業改善・Web集客を支援する。',
        ], 7.5, 11)
        lines(156, 515, [
            '代表者が不動産仲介営業として現場を経験し、社内トップセールスを達成。',
            '不動産業務とIT活用の双方を理解し、顧客に合わせた伴走型支援を行う。',
        ], 7.1, 10)
        t(155, 558, '代表者 橘 大輔（不動産営業経験・上記資格保有）', 7.2)
        t(155, 608, '新規創業（過去の事業経営はなし）', 8)

        # Startup preparation: no material purchase / permits
        t(155, 659, '該当なし（無店舗・無在庫のコンサルティング事業）', 7.4)
        t(155, 682, '必要な許認可は現時点でなし。個人情報保護・情報セキュリティ体制を整備する。', 7.2)

    elif page_no == 2:
        # Operating funds (unit: thousand yen)
        t(360, 103, '0', 8.5)
        t(360, 126, '0', 8.5)
        t(360, 149, '3,000', 8.5)
        t(480, 184, '3,000', 8.5)
        t(480, 256, '0', 8.5)
        t(480, 400, '0', 8.5)
        t(480, 434, '0', 8.5)

        # Funding usage / total
        t(430, 522, '1,000', 8.5)
        t(430, 545, '2,000', 8.5)
        t(430, 668, '2,000', 8.5)
        t(520, 668, '3,000', 8.5)
        t(480, 710, '3,000', 8.5)
        # funding detail
        t(158, 553, '代表者', 8)
        t(245, 553, '自己資金', 8)
        t(158, 585, '日本政策金融公庫', 7.5)
        t(270, 585, '2,000', 8.5)
        t(395, 585, '年2.5%（想定）', 7.2)
        t(470, 585, '33.3', 8.2)
        t(545, 585, '5', 8.2)
        t(158, 617, '借入金合計', 8)

    elif page_no == 3:
        # P&L: 1st and 2nd fiscal year, units: thousand yen
        vals = [
            ('12,000', '30,000'), ('4,800', '10,500'), ('7,200', '19,500'),
            ('2,400', '7,200'), ('0', '0'), ('0', '0'), ('0', '0'),
            ('3,600', '6,300'), ('6,000', '13,500'), ('1,200', '6,000'),
        ]
        tops = [136, 169, 201, 248, 281, 314, 347, 380, 413, 448]
        for top, (a, b) in zip(tops, vals):
            t(303, top, a, 8.2)
            t(414, top, b, 8.2)
        lines(430, 136, [
            '顧問契約・DX導入支援・Webマーケティング受注を積み上げる。',
            '1年目：月平均売上1,000千円、2年目：月平均売上2,500千円。',
        ], 6.8, 10)
        lines(430, 169, [
            '外注費・SaaS利用料等を含む。粗利率60%以上を目標。',
        ], 6.8, 10)
        lines(430, 448, [
            '代表者1名を中心に運営。固定費を抑え、必要時のみ外部委託を活用。',
        ], 6.8, 10)

        # Sales / purchasing table
        t(130, 520, '中小・中堅不動産会社', 7.4)
        t(230, 520, '年 12,000千円', 7.2)
        t(322, 520, '月次・銀行振込', 7.2)
        t(390, 520, 'SaaS事業者・外部専門家', 7.0)
        t(495, 520, '年 1,200千円', 7.2)
        t(130, 555, '不動産関連企業', 7.4)
        t(230, 555, '年 3,000千円', 7.2)
        t(322, 555, '月次・銀行振込', 7.2)
        t(390, 555, 'クラウド・広告サービス', 7.0)
        t(495, 555, '年 1,000千円', 7.2)

        # Existing borrowing: none
        t(150, 704, '該当なし（創業前のため借入残高なし）', 7.5)

    elif page_no == 4:
        lines(78, 155, [
            '本事業は、不動産業界の現場経験を基礎に、業務改善とWeb集客を一体で支援する。',
            '創業初期は代表者1名で運営し、オフィス賃料・在庫・設備投資を抑える。',
            '資金は、外部専門家への業務委託、SaaS利用、営業・広告、運転資金に充当する。',
            '顧問契約による継続収入を積み上げ、初年度から黒字化と計画的な返済を目指す。',
            '不動産会社の業務フローを理解した提案と、導入後の運用支援を差別化要素とする。',
        ], 8.2, 14)
        lines(78, 520, [
            '新規創業のため、再挑戦支援保証に該当する過去の廃業・解散等はない。',
            '前職での不動産営業経験とIT活用企業での業務改善経験を今回の開業に活かす。',
        ], 8.2, 14)

    c.showPage()
    c.save()
    return buf.getvalue()


reader = PdfReader(str(SRC))
writer = PdfWriter()
for idx, page in enumerate(reader.pages, start=1):
    overlay = PdfReader(BytesIO(make_overlay(idx))).pages[0]
    page.merge_page(overlay)
    writer.add_page(page)

with OUT.open('wb') as f:
    writer.write(f)

print(OUT)
