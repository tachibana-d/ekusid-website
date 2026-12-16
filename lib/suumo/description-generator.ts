import { analyzeText } from "./ai-client";
import { descriptionResponseSchema } from "./schema";
import { descriptionPrompt } from "./prompts";
import type { SuumoRecord } from "./types";

const schema = {
  type: "object",
  properties: { description: { type: "string" } },
  required: ["description"],
  additionalProperties: false,
};

export async function generateDescription(record: SuumoRecord) {
  const raw = await analyzeText(descriptionPrompt, record, schema);
  return descriptionResponseSchema.parse(raw).description.trim();
}
