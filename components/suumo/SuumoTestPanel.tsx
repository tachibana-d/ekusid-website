"use client";

import { useState, type ReactNode } from "react";
import { AlertTriangle, ArrowRight, Check, ChevronDown, CircleCheck, FileCheck2, FileText, MapPin, Sparkles } from "lucide-react";

type DemoProperty = {
  record: Record<string, string>;
  notes: string[];
  aiCheck: { result: string; issues: string[] };
  processing: { startedAt: string; finishedAt: string; durationMs: number | null; durationNote: string };
};

const flowSteps = ["募集図面解析", "物件情報抽出", "設備抽出", "紹介文生成", "元図面との照合", "掲載準備完了"];

export default function SuumoTestPanel({ properties }: { properties: DemoProperty[] }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const property = properties[selectedIndex];
  const record = property.record;
  const needsReview = property.aiCheck.result.startsWith("要確認");
  const equipment = record["設備"].split("、");

  return (
    <main className="min-h-screen bg-[#f7f8fa] text-slate-800">
      <div className="mx-auto max-w-[1440px] px-5 py-7 md:px-8 md:py-10">
        <header className="border-b border-slate-200 pb-7">
          <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#315b88]"><Sparkles size={15} /> SUUMO LISTING PREP AI</p>
          <div className="mt-3 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div><h1 className="text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">募集図面 → 掲載準備データ変換デモ</h1><p className="mt-2 text-sm text-slate-500">募集図面の読み取りから、掲載に必要な情報整理・最終確認までの処理結果を表示しています。</p></div>
            <span className="inline-flex w-fit items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600"><FileCheck2 size={15} className="text-[#315b88]" /> 処理済みデータを表示中</span>
          </div>
        </header>

        <section className="mt-6 rounded-md border border-slate-200 bg-slate-100/70 px-4 py-3.5 md:flex md:items-start md:gap-4"><span className="inline-flex rounded bg-slate-700 px-2 py-1 text-[11px] font-semibold tracking-wide text-white">DEMO</span><p className="mt-2 text-sm leading-6 text-slate-600 md:mt-0">こちらはデモ用の管理画面です。実際の導入では、各社が現在利用しているExcelやスプレッドシート、社内システムなど、既存の業務環境に合わせて構築します。</p></section>

        <section className="mt-6 rounded-md border border-slate-200 bg-white p-4 md:p-5">
          <div className="mb-4 flex items-center justify-between"><div><p className="text-xs font-medium text-slate-500">処理フロー</p><h2 className="mt-1 text-base font-semibold text-slate-800">募集図面から掲載準備まで</h2></div><span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#267057]"><CircleCheck size={16} /> 全工程完了</span></div>
          <div className="flex min-w-max items-center gap-2 overflow-x-auto pb-1">{flowSteps.map((step, index) => <div className="flex items-center gap-2" key={step}><div className="flex items-center gap-2 rounded-md border border-[#c9d9e8] bg-[#f5f9fc] px-3 py-2.5 text-sm font-medium text-[#315b88]"><span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#315b88] text-[10px] text-white"><Check size={12} /></span>{step}</div>{index < flowSteps.length - 1 && <ArrowRight size={15} className="shrink-0 text-slate-300" />}</div>)}</div>
        </section>

        <section className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4"><Metric label="処理物件" value="3物件" note="募集図面から抽出" /><Metric label="Code X処理時間" value="約97秒" note="※3物件の実測値" /><Metric label="人による手入力" value="8分14秒" note="※1物件あたり" /><Metric label="精度検証" value="明確な不一致 0件" note="※3物件・90項目" emphasis /></section>

        <div className="mt-6 grid gap-5 xl:grid-cols-[350px_minmax(0,1fr)]">
          <aside><div className="mb-3 flex items-end justify-between"><div><p className="text-xs font-medium text-slate-500">物件一覧</p><h2 className="mt-1 text-lg font-semibold text-slate-800">処理済みの募集図面</h2></div><span className="text-xs text-slate-400">3件</span></div><div className="space-y-2.5">{properties.map((item, index) => <PropertySelector key={item.record["物件名"]} property={item} active={index === selectedIndex} onClick={() => setSelectedIndex(index)} />)}</div><div className="mt-4 rounded-md border border-slate-200 bg-white p-3.5 text-xs leading-5 text-slate-500">保存済みの抽出結果を表示しています。Google Sheetsへの登録は行っていません。</div></aside>

          <section className="min-w-0 rounded-md border border-slate-200 bg-white">
            <div className="flex flex-col gap-4 border-b border-slate-200 px-5 py-5 md:flex-row md:items-start md:justify-between md:px-6"><div><p className="text-xs text-slate-400">元図面ファイル：{record["元図面ファイル名"]}</p><h2 className="mt-2 text-2xl font-semibold text-slate-900">{record["物件名"]}</h2><p className="mt-1 text-sm text-slate-500">{record["号室"]}　/　{record["間取り"]}　/　{record["専有面積(㎡)"]}</p></div><StatusBadge needsReview={needsReview} /></div>
            <div className="space-y-6 p-5 md:p-6">
              <div className="grid gap-5 lg:grid-cols-2">
                <DataSection title="基本情報"><DataGrid fields={[["物件名", record["物件名"]], ["号室", record["号室"]], ["所在地", record["所在地"]], ["間取り", record["間取り"]], ["専有面積", record["専有面積(㎡)"]], ["構造", record["構造"]], ["所在階", record["所在階"]], ["建物階数", record["建物階数"]], ["築年月", record["築年月"]], ["入居可能日", record["入居可能日"]]]} /></DataSection>
                <div className="space-y-5"><DataSection title="交通情報" icon={<MapPin size={16} />}><div className="space-y-2.5 text-sm"><RouteRow number="1" route={record["路線①"]} station={record["最寄駅①"]} walk={record["徒歩①(分)"]} /><RouteRow number="2" route={record["路線②"]} station={record["最寄駅②"]} walk={record["徒歩②(分)"]} /></div></DataSection><DataSection title="賃料条件"><DataGrid fields={[["賃料", record["賃料"]], ["管理費", record["管理費"]], ["敷金", record["敷金"]], ["礼金", record["礼金"]], ["契約期間", record["契約期間"]], ["更新料", record["更新料"]]]} /></DataSection></div>
              </div>
              <DataSection title="設備" icon={<FileText size={16} />} action={`${equipment.length}項目`}><div className="flex flex-wrap gap-2">{equipment.map((item) => <span key={item} className="rounded border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-sm text-slate-700">{item}</span>)}</div></DataSection>
              <DataSection title="紹介文" icon={<Sparkles size={16} />}><p className="rounded border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-7 text-slate-700">{record["紹介文"]}</p></DataSection>
              <section className={`rounded-md border p-4 ${needsReview ? "border-amber-200 bg-amber-50/60" : "border-[#cce6db] bg-[#f5faf7]"}`}><div className="flex gap-3"><span className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded ${needsReview ? "bg-amber-100 text-amber-700" : "bg-[#d9eee4] text-[#267057]"}`}>{needsReview ? <AlertTriangle size={16} /> : <Check size={16} />}</span><div><p className="text-xs font-medium text-slate-500">AIチェック結果</p><h3 className={`mt-1 text-base font-semibold ${needsReview ? "text-amber-900" : "text-[#24634c]"}`}>{needsReview ? "要確認" : "問題なし"}</h3><p className="mt-1.5 text-sm leading-6 text-slate-700">{property.aiCheck.result}</p></div></div></section>
            </div>
          </section>
        </div>

        <details className="group mt-6 rounded-md border border-slate-200 bg-white"><summary className="flex cursor-pointer list-none items-center justify-between px-5 py-4 md:px-6"><div><p className="text-xs font-medium text-slate-500">検証結果</p><p className="mt-1 text-sm text-slate-700">3物件・90項目の検証データ（クリックして表示）</p></div><ChevronDown className="text-slate-400 transition group-open:rotate-180" size={18} /></summary><div className="grid gap-3 border-t border-slate-200 p-5 sm:grid-cols-2 lg:grid-cols-5 md:p-6"><ValidationMetric label="一致" value="70" tone="good" /><ValidationMetric label="表記差のみ" value="11" /><ValidationMetric label="不一致" value="0" tone="good" /><ValidationMetric label="要確認" value="9" tone="warn" /><ValidationMetric label="比較項目" value="90" /><p className="rounded border border-slate-200 bg-slate-50 p-3.5 text-sm leading-6 text-slate-600 sm:col-span-2 lg:col-span-5">今回の3物件テストでは、数値・物件条件の明確な不一致は0件です。表記差・要確認には、更新料の「分」の有無、保証会社の表記粒度、3路線を2経路欄へ格納したケース等を含みます。</p></div></details>
      </div>
    </main>
  );
}

function Metric({ label, value, note, emphasis = false }: { label: string; value: string; note: string; emphasis?: boolean }) { return <div className="rounded-md border border-slate-200 bg-white px-4 py-4"><p className="text-xs font-medium text-slate-500">{label}</p><p className={`mt-2 text-xl font-semibold ${emphasis ? "text-[#267057]" : "text-slate-900"}`}>{value}</p><p className="mt-1 text-xs text-slate-400">{note}</p></div>; }
function PropertySelector({ property, active, onClick }: { property: DemoProperty; active: boolean; onClick: () => void }) { const record = property.record; const needsReview = property.aiCheck.result.startsWith("要確認"); return <button type="button" onClick={onClick} className={`w-full rounded-md border p-4 text-left transition-colors ${active ? "border-[#799bbc] bg-[#f5f9fc]" : "border-slate-200 bg-white hover:border-slate-300"}`}><div className="flex items-start justify-between gap-3"><div><h3 className="font-semibold text-slate-800">{record["物件名"]}</h3><p className="mt-1 text-sm text-slate-500">{record["号室"]}　/　{record["間取り"]}　/　{record["専有面積(㎡)"]}</p></div><StatusBadge needsReview={needsReview} compact /></div><div className="mt-3 border-t border-slate-200/80 pt-3 text-sm"><span className="font-semibold text-slate-800">{record["賃料"]}</span><span className="ml-2 text-slate-500">管理費 {record["管理費"]}</span></div></button>; }
function StatusBadge({ needsReview, compact = false }: { needsReview: boolean; compact?: boolean }) { const base = compact ? "px-2 py-1 text-[11px]" : "px-3 py-1.5 text-xs"; return <span className={`inline-flex shrink-0 items-center gap-1 rounded font-medium ${base} ${needsReview ? "bg-amber-100 text-amber-800" : "bg-[#dceee4] text-[#24634c]"}`}>{needsReview ? <AlertTriangle size={compact ? 12 : 14} /> : <Check size={compact ? 12 : 14} />}{needsReview ? "要確認" : "問題なし"}</span>; }
function DataSection({ title, icon, action, children }: { title: string; icon?: ReactNode; action?: string; children: ReactNode }) { return <section className="rounded-md border border-slate-200"><div className="flex items-center gap-2 border-b border-slate-200 bg-slate-50 px-4 py-3"><span className="text-[#315b88]">{icon}</span><h3 className="text-sm font-semibold text-slate-800">{title}</h3>{action && <span className="ml-auto text-xs text-slate-500">{action}</span>}</div><div className="p-4">{children}</div></section>; }
function DataGrid({ fields }: { fields: [string, string][] }) { return <dl className="grid grid-cols-2 gap-x-5 gap-y-3 text-sm">{fields.map(([label, value]) => <div key={label} className="min-w-0"><dt className="text-xs text-slate-500">{label}</dt><dd className="mt-1 break-words font-medium text-slate-800">{value}</dd></div>)}</dl>; }
function RouteRow({ number, route, station, walk }: { number: string; route: string; station: string; walk: string }) { return <div className="grid grid-cols-[24px_1fr] gap-2"><span className="flex h-6 w-6 items-center justify-center rounded bg-[#edf4fa] text-xs font-semibold text-[#315b88]">{number}</span><p className="leading-6 text-slate-700"><span className="font-medium">{route}</span>　{station}　徒歩{walk}</p></div>; }
function ValidationMetric({ label, value, tone = "normal" }: { label: string; value: string; tone?: "normal" | "good" | "warn" }) { const color = tone === "good" ? "text-[#267057]" : tone === "warn" ? "text-amber-700" : "text-slate-800"; return <div className="rounded border border-slate-200 bg-slate-50 p-3.5"><p className="text-xs text-slate-500">{label}</p><p className={`mt-1.5 text-xl font-semibold ${color}`}>{value}</p></div>; }
