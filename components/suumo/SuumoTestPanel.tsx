"use client";

import { useState } from "react";
import type { ProcessResponse } from "@/lib/suumo/types";

export default function SuumoTestPanel() {
  const [result, setResult] = useState<ProcessResponse | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function runTest() {
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const response = await fetch("/api/suumo/process", { method: "POST" });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error || "処理に失敗しました。");
      setResult(body);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "処理に失敗しました。");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-card border border-border-base bg-white p-6 shadow-card md:p-8">
      <button
        type="button"
        onClick={runTest}
        disabled={loading}
        className="rounded-btn bg-navy px-6 py-3.5 font-medium text-white transition hover:bg-navy-light disabled:cursor-wait disabled:opacity-60"
      >
        {loading ? "解析中…" : "グランシティ新宿をテスト"}
      </button>

      {error && <p className="mt-6 rounded-lg bg-red-50 p-4 text-sm leading-7 text-red-700">{error}</p>}

      {result && (
        <div className="mt-8 space-y-8">
          <div className="grid gap-4 md:grid-cols-4">
            <Summary label="一致項目数" value={`${result.comparison?.matchedCount ?? 0} / ${result.comparison?.comparedCount ?? 0}`} />
            <Summary label="一致率" value={`${result.comparison?.matchRate ?? 0}%`} />
            <Summary label="AIチェック" value={result.check.result} />
            <Summary label="処理時間" value={`${(result.timing.durationMs / 1000).toFixed(1)}秒`} />
          </div>

          <div>
            <h2 className="mb-3 text-xl font-bold text-navy">処理情報</h2>
            <p className="text-sm text-text-gray">対象ファイル：{result.targetFile}</p>
            <p className="text-sm text-text-gray">開始：{result.timing.startedAt}</p>
            <p className="text-sm text-text-gray">終了：{result.timing.finishedAt}</p>
          </div>

          <div className="overflow-x-auto">
            <h2 className="mb-3 text-xl font-bold text-navy">AI抽出値・ゴールドデータ比較</h2>
            <table className="min-w-[980px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-navy text-white">
                  <th className="border border-white/20 p-3">項目</th>
                  <th className="border border-white/20 p-3">AI抽出</th>
                  <th className="border border-white/20 p-3">ゴールド</th>
                  <th className="border border-white/20 p-3">判定</th>
                  <th className="border border-white/20 p-3">差分・補足</th>
                </tr>
              </thead>
              <tbody>
                {result.comparison?.comparisons.map((item) => (
                  <tr key={item.field} className={item.matched ? "" : "bg-red-50"}>
                    <td className="border border-border-base p-3 font-medium">{item.field}</td>
                    <td className="max-w-md border border-border-base p-3 whitespace-pre-wrap">{item.aiValue}</td>
                    <td className="max-w-md border border-border-base p-3 whitespace-pre-wrap">{item.goldValue}</td>
                    <td className="border border-border-base p-3">{item.detail?.includes("文字列一致") ? "別評価" : item.matched ? "一致" : "不一致"}</td>
                    <td className="border border-border-base p-3">{item.detail || ""}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

function Summary({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-bg-light p-4">
      <p className="text-xs text-text-gray">{label}</p>
      <p className="mt-2 break-words text-lg font-bold text-navy">{value}</p>
    </div>
  );
}
