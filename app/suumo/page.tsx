import SuumoTestPanel from "@/components/suumo/SuumoTestPanel";

export const metadata = { title: "SUUMO掲載準備AI" };

export default function SuumoPage() {
  return (
    <section className="min-h-screen bg-bg-light py-16 md:py-24">
      <div className="mx-auto max-w-container px-6 md:px-10">
        <p className="mb-3 text-sm font-medium tracking-[0.18em] text-emerald">SUUMO LISTING AI</p>
        <h1 className="text-3xl font-bold text-navy md:text-4xl">グランシティ新宿 1件テスト</h1>
        <p className="mt-4 max-w-3xl leading-8 text-text-gray">
          募集図面だけを使って30項目を抽出し、紹介文生成・AIチェック後に、読み取り専用の正解データと比較します。
          この画面からはGoogle SheetsへのAIデータ登録を行いません。
        </p>
        <div className="mt-10">
          <SuumoTestPanel />
        </div>
      </div>
    </section>
  );
}
