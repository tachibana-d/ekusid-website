import type { Metadata } from "next";
import Link from "next/link";
import Story, { StoryLink } from "./Story";
import LineDemo from "./LineDemo";
import styles from "./page.module.css";

const title = "地域密着型LINEサービス｜不動産会社のAIアフターサポート";
const description =
  "LINE公式アカウントで地域の暮らしに役立つ情報を配信し、住まいの相談にはAIが一次対応。Ekusidが開設から運用改善まで支援します。";
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/services/line-ai" },
  openGraph: {
    title,
    description,
    url: "/services/line-ai",
    images: ["/ogp-ekusid-v2-1200x630.png"],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/ogp-ekusid-v2-1200x630.png"],
  },
};

export default function LineAiPage() {
  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <div className={styles.wrap}>
          <div className={styles.copy}>
            <strong>地域の不動産会社向け　LINE × AI</strong>
            <h1>
              成約後も
              <br />
              <em>街の話題</em>でつながる。
            </h1>
            <p>
              週末のイベントや暮らしに役立つ情報をLINEで配信。
              <br />
              住み替えやリフォームの相談にはAIが一次対応し
              <br />
              次のご相談を受けられる窓口をつくります。
            </p>
            <Link className={styles.cta} href="/contact">
              30分の無料相談を申し込む　→
            </Link>
            <StoryLink />
          </div>
          <LineDemo />
        </div>
      </div>
      <Story />
      <section id="service" className={styles.wrap}>
        <div className={styles.label}>SERVICE</div>
        <h2>
          暮らしの情報も住まいの相談も。
          <br />
          いつものLINEで。
        </h2>
        <div className={styles.grid}>
          <article>
            <i>01</i>
            <h3>友だち登録のきっかけをつくる</h3>
            貴社のLINE公式アカウントを開設。来店やお問い合わせの際に希望するお客様へ登録をご案内します。以前ご契約いただいた方も対象です。
          </article>
          <article>
            <i>02</i>
            <h3>地域に合った情報を届ける</h3>
            商店街の催しやお得な情報、防災のお知らせなど、商圏に合わせてテーマを選びます。地域情報を扱うAIの構築から配信設定まで支援します。
          </article>
          <article>
            <i>03</i>
            <h3>相談したいときに受け付ける</h3>
            トーク画面に「住まいの相談」メニューを設置。住み替えやリフォームのご相談にAIが一次対応し、担当者に相談するきっかけをつくります。
          </article>
        </div>
      </section>
      <section className={styles.flow}>
        <div className={styles.wrap}>
          <div className={styles.label}>FLOW</div>
          <h2>導入からの一年間</h2>
          <dl>
            <dt>1〜3か月</dt>
            <dd>公式アカウントとメニューを整え、地域情報の配信を始めます。</dd>
            <dt>4〜6か月</dt>
            <dd>
              配信への反応を見ながらテーマや配信のタイミングを調整します。
            </dd>
            <dt>7〜9か月</dt>
            <dd>
              友だち数の推移を確認し、店頭や既存のお客様への登録案内を見直します。
            </dd>
            <dt>10〜12か月</dt>
            <dd>
              相談件数を振り返り、再相談や紹介につながるようメニューを改善します。
            </dd>
          </dl>
          <p>上記は進め方の一例です。貴社の運用体制に合わせて調整します。</p>
        </div>
      </section>
      <section className={styles.price + " " + styles.wrap}>
        <div className={styles.label}>PRICE & CONTACT</div>
        <h2>どの街で何を届けますか？</h2>
        <p>
          30分の無料相談で対象地域やお客様に届けたい情報をお聞かせください。
          <br />
          アカウントの開設からAIの構築、運用支援まで、必要な内容に応じて個別にお見積もりします。
        </p>
        <Link className={styles.cta} href="/contact">
          30分の無料相談を申し込む　→
        </Link>
        <p>お問い合わせ内容に「地域密着型LINEサービス」とご記入ください。</p>
      </section>
    </div>
  );
}
