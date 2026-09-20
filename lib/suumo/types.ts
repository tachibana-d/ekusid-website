export const SUUMO_FIELDS = [
  "物件名",
  "号室",
  "賃料",
  "管理費",
  "所在地",
  "路線①",
  "最寄駅①",
  "徒歩①(分)",
  "路線②",
  "最寄駅②",
  "徒歩②(分)",
  "敷金",
  "礼金",
  "間取り",
  "専有面積(㎡)",
  "構造",
  "所在階",
  "建物階数",
  "築年月",
  "入居可能日",
  "契約期間",
  "更新料",
  "保証会社",
  "火災保険",
  "設備",
  "広告掲載可否",
  "内見可否",
  "紹介文",
  "AIチェック結果",
  "元図面ファイル名",
] as const;

export type SuumoField = (typeof SUUMO_FIELDS)[number];
export type SuumoRecord = Record<SuumoField, string>;

export type ExtractionResult = {
  record: SuumoRecord;
  notes: string[];
};

export type FieldComparison = {
  field: SuumoField;
  aiValue: string;
  goldValue: string;
  matched: boolean;
  detail?: string;
};

export type ComparisonResult = {
  comparisons: FieldComparison[];
  comparedCount: number;
  matchedCount: number;
  matchRate: number;
};

export type CheckResult = {
  result: string;
  issues: string[];
};

export type ProcessResponse = {
  targetFile: string;
  record: SuumoRecord;
  goldRecord?: SuumoRecord;
  comparison?: ComparisonResult;
  check: CheckResult;
  timing: {
    startedAt: string;
    finishedAt: string;
    durationMs: number;
  };
};
