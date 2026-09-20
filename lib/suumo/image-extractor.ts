import { analyzeImage } from "./ai-client";
import { extractionResponseSchema } from "./schema";
import { extractionPrompt } from "./prompts";
import type { ExtractionResult } from "./types";

const schema = {
  type: "object",
  properties: {
    record: {
      type: "object",
      properties: Object.fromEntries([
        "物件名", "号室", "賃料", "管理費", "所在地", "路線①", "最寄駅①", "徒歩①(分)", "路線②", "最寄駅②", "徒歩②(分)", "敷金", "礼金", "間取り", "専有面積(㎡)", "構造", "所在階", "建物階数", "築年月", "入居可能日", "契約期間", "更新料", "保証会社", "火災保険", "設備", "広告掲載可否", "内見可否", "紹介文", "AIチェック結果", "元図面ファイル名",
      ].map((field) => [field, { type: "string" }])),
      required: ["物件名", "号室", "賃料", "管理費", "所在地", "路線①", "最寄駅①", "徒歩①(分)", "路線②", "最寄駅②", "徒歩②(分)", "敷金", "礼金", "間取り", "専有面積(㎡)", "構造", "所在階", "建物階数", "築年月", "入居可能日", "契約期間", "更新料", "保証会社", "火災保険", "設備", "広告掲載可否", "内見可否", "紹介文", "AIチェック結果", "元図面ファイル名"],
      additionalProperties: false,
    },
    notes: { type: "array", items: { type: "string" } },
  },
  required: ["record", "notes"],
  additionalProperties: false,
};

export async function extractFromImage(fileName: string): Promise<ExtractionResult> {
  const raw = await analyzeImage(fileName, extractionPrompt, schema);
  return extractionResponseSchema.parse(raw);
}
