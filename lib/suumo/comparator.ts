import { SUUMO_FIELDS, type ComparisonResult, type SuumoRecord } from "./types";

const semanticFields = new Set(["紹介文", "AIチェック結果"]);

export function compareRecords(ai: SuumoRecord, gold: SuumoRecord): ComparisonResult {
  const comparisons = SUUMO_FIELDS.map((field) => {
    if (semanticFields.has(field)) {
      return {
        field,
        aiValue: ai[field],
        goldValue: gold[field],
        matched: true,
        detail: "文字列一致ではなく、AIチェック結果で評価",
      };
    }
    const matched = ai[field] === gold[field];
    return {
      field,
      aiValue: ai[field],
      goldValue: gold[field],
      matched,
      detail: matched ? undefined : `AI:「${ai[field]}」 / 正解:「${gold[field]}」`,
    };
  });
  const exact = comparisons.filter((comparison) => !semanticFields.has(comparison.field));
  const matchedCount = exact.filter((comparison) => comparison.matched).length;
  return {
    comparisons,
    comparedCount: exact.length,
    matchedCount,
    matchRate: exact.length ? Math.round((matchedCount / exact.length) * 1000) / 10 : 0,
  };
}
