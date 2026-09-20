import { SUUMO_FIELDS, type SuumoRecord } from "./types";

const normalizeText = (value: string) => value.replace(/[ \t]+/g, " ").trim();

export function normalizeRecord(record: SuumoRecord, fileName: string): SuumoRecord {
  const normalized = Object.fromEntries(
    SUUMO_FIELDS.map((field) => [field, normalizeText(record[field] || "要確認：値を取得できません")]),
  ) as SuumoRecord;

  normalized["元図面ファイル名"] = fileName;
  return normalized;
}
