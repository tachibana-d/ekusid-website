import fs from "node:fs/promises";
import path from "node:path";
import { checkAgainstImage } from "./checker";
import { compareRecords } from "./comparator";
import { generateDescription } from "./description-generator";
import { extractFromImage } from "./image-extractor";
import { normalizeRecord } from "./normalizer";
import { readGoldRecord } from "./sheets-reader";
import type { ProcessResponse } from "./types";

export async function processGrandCity(): Promise<ProcessResponse> {
  const targetFile = (await fs.readdir(path.join(process.cwd(), "input"))).find((file) => file.includes("グランシティ新宿") && file.endsWith(".png"));
  if (!targetFile) throw new Error("inputフォルダにグランシティ新宿のPNGが見つかりません。");

  const startedAt = new Date().toISOString();
  const start = performance.now();

  // ゴールドデータは、AIの回答確定後に初めて読み取る。
  const extracted = normalizeRecord((await extractFromImage(targetFile)).record, targetFile);
  extracted["紹介文"] = await generateDescription(extracted);
  const check = await checkAgainstImage(targetFile, extracted);
  extracted["AIチェック結果"] = check.result;

  const goldRecord = await readGoldRecord(extracted["物件名"], extracted["号室"]);
  if (!goldRecord) throw new Error(`正解データ_人間入力に「${extracted["物件名"]} / ${extracted["号室"]}」が見つかりません。`);

  const finishedAt = new Date().toISOString();
  return {
    targetFile,
    record: extracted,
    goldRecord,
    comparison: compareRecords(extracted, goldRecord),
    check,
    timing: { startedAt, finishedAt, durationMs: Math.round(performance.now() - start) },
  };
}
