import { analyzeImage } from "./ai-client";
import { checkResponseSchema } from "./schema";
import { checkPrompt } from "./prompts";
import type { CheckResult, SuumoRecord } from "./types";

const schema = {
  type: "object",
  properties: {
    result: { type: "string" },
    issues: { type: "array", items: { type: "string" } },
  },
  required: ["result", "issues"],
  additionalProperties: false,
};

export async function checkAgainstImage(fileName: string, record: SuumoRecord): Promise<CheckResult> {
  const raw = await analyzeImage(fileName, `${checkPrompt}\n\n抽出結果:\n${JSON.stringify(record)}`, schema);
  return checkResponseSchema.parse(raw);
}
