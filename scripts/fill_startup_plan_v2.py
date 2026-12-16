from io import BytesIO
from pathlib import Path
from pypdf import PdfReader, PdfWriter
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas

SRC = Path('/Users/tachibanadaisuke/Downloads/創業 (1).pdf')
OUT = Path('/Users/tachibanadaisuke/works/ekusid/output/pdf/ekusid-創業再挑戦計画書_記入案.pdf')
W, H, SCALE = 595.2, 841.68, 120/72
pdfmetrics.registerFont(TTFont('AppleGothic', '/System/Library/Fonts/Supplemental/AppleGothic.ttf'))

def overlay(n):
    b = BytesIO(); c = canvas.Canvas(b, pagesize=(W, H))
    def p(x, y, s, size=7.2):
        c.setFillColorRGB(.08, .08, .08); c.setFont('AppleGothic', size)
        c.drawString(x/SCALE, H-y/SCALE, s)
    def ml(x, y, ss, size=7.2, gap=12):
        for i, s in enumerate(ss): p(x, y+i*gap, s, size)
    def box(x1, y1, x2, y2):
        c.setFillColorRGB(1, 1, 1)
        c.rect(x1/SCALE, H-y2/SCALE, (x2-x1)/SCALE, (y2-y1)/SCALE, fill=1, stroke=0)
    if n == 1:
        box(515, 300, 835, 327); box(515, 335, 835, 361)
        p(680, 183, '2026', 8); p(595, 314, '株式会社Ekusid', 8); p(595, 348, '橘 大輔', 8)
        box(242, 417, 450, 460); box(572, 417, 840, 460); box(242, 468, 840, 516)
        p(310, 440, '✓ 会社事業', 7.2); p(582, 440, '株式会社Ekusid', 7.2)
        p(300, 490, '横浜市（予定）', 7.2); p(620, 549, '2026年', 7.2)
        box(242, 579, 450, 620); box(572, 579, 840, 620)
        p(260, 601, 'DXコンサルティング・Webマーケティング', 6.8); p(650, 601, '100万円（予定）', 7.2)
        box(242, 629, 450, 673); box(572, 629, 840, 673)
        ml(255, 646, ['宅地建物取引士・賃貸不動産経営管理士', '2級FP技能士'], 5.7, 9)
        box(242, 732, 840, 778); box(242, 784, 840, 829); box(242, 836, 450, 880); box(572, 836, 840, 880); box(242, 888, 840, 932); box(242, 940, 840, 1060)
        p(258, 707, '1名（代表者）', 7.2)
        ml(255, 752, ['不動産業界の現場経験とIT技術を融合し、', '中小不動産会社の業務効率化・営業改善・Web集客を支援する。'], 6.5, 11)
        ml(255, 804, ['代表者が不動産仲介営業で社内トップセールスを達成。', '不動産業務とIT活用の双方を理解し、伴走型支援を行う。'], 6.2, 10)
        p(255, 900, '代表者 橘 大輔（不動産営業経験・上記資格保有）', 6.4)
        p(255, 980, '✓ 事業を経営していたことはない（新規創業）', 6.3)
        # Leave the checklist area untouched; the printed form is clearer without
        # forcing uncertain items into the small checkboxes.
    elif n == 2:
        # Operating funds and equipment: amounts in thousand yen
        box(710, 111, 842, 137); box(710, 145, 842, 171); box(710, 178, 842, 204); box(685, 272, 842, 302)
        p(730, 157, '0'); p(730, 190, '0'); p(730, 224, '3,000'); p(730, 289, '3,000')
        box(710, 407, 842, 433); box(710, 446, 842, 472); box(685, 535, 842, 567); box(710, 705, 842, 736); box(685, 709, 842, 744)
        p(730, 421, '0'); p(730, 460, '0'); p(730, 550, '0'); p(730, 725, '0'); p(730, 762, '0')
        p(690, 892, '1,000'); p(690, 955, '2,000'); p(690, 1116, '2,000'); p(820, 1116, '3,000'); p(820, 1228, '3,000')
        p(175, 1045, '代表者', 6.5); p(330, 1045, '自己資金', 6.5); p(470, 1045, '1,000', 7)
        p(175, 1092, '日本政策金融公庫', 6.2); p(330, 1092, '創業融資', 6.5); p(470, 1092, '2,000', 7)
        p(500, 1092, '年2.5%（想定）', 6); p(640, 1092, '33.3', 6.5); p(785, 1092, '5', 6.5)
    elif n == 3:
        rows = [('12,000','30,000'),('4,800','10,500'),('7,200','19,500'),('2,400','7,200'),('0','0'),('0','0'),('0','0'),('3,600','6,300'),('6,000','13,500'),('1,200','6,000')]
        ys = [224, 265, 306, 357, 398, 439, 480, 521, 572, 618]
        for y,(a,bb) in zip(ys,rows): p(350,y,a,7); p(450,y,bb,7)
        ml(535, 224, ['顧問契約・DX導入支援・Webマーケティング受注を積み上げる。','1年目：月平均売上1,000千円、2年目：月平均売上2,500千円。'], 5.8, 9)
        p(535, 265, '外注費・SaaS利用料等を含む。粗利率60%以上を目標。', 5.8)
        p(535, 618, '代表者1名を中心に運営。必要時のみ外部委託を活用。', 5.8)
        p(145, 820, '中小・中堅不動産会社', 6.2); p(250, 820, '年 12,000千円', 6.2); p(365, 820, '月次・銀行振込', 6.2)
        p(495, 820, 'SaaS事業者・外部専門家', 5.8); p(695, 820, '年 1,200千円', 6.2)
        p(145, 877, '不動産関連企業', 6.2); p(250, 877, '年 3,000千円', 6.2); p(365, 877, '月次・銀行振込', 6.2)
        p(495, 877, 'クラウド・広告サービス', 5.8); p(695, 877, '年 1,000千円', 6.2)
        p(150, 1080, '該当なし（創業前のため借入残高なし）', 6.5)
    else:
        ml(145, 295, ['本事業は、不動産業界の現場経験を基礎に、業務改善とWeb集客を一体で支援する。','創業初期は代表者1名で運営し、オフィス賃料・在庫・設備投資を抑える。','資金は、外部専門家への業務委託、SaaS利用、営業・広告、運転資金に充当する。','顧問契約による継続収入を積み上げ、初年度から黒字化と計画的な返済を目指す。','不動産会社の業務フローを理解した提案と、導入後の運用支援を差別化要素とする。'], 7.2, 16)
        ml(145, 585, ['新規創業のため、再挑戦支援保証に該当する過去の廃業・解散等はない。','前職での不動産営業経験とIT活用企業での業務改善経験を今回の開業に活かす。'], 7.2, 16)
    c.showPage(); c.save(); return b.getvalue()

r=PdfReader(str(SRC)); w=PdfWriter()
for i,page in enumerate(r.pages,1):
    page.merge_page(PdfReader(BytesIO(overlay(i))).pages[0]); w.add_page(page)
with OUT.open('wb') as f: w.write(f)
print(OUT)
