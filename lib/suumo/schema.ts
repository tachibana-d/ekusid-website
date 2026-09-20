import { z } from "zod";
import { SUUMO_FIELDS } from "./types";

const fieldSchema = z.string().trim();

export const suumoRecordSchema = z.object(
  Object.fromEntries(SUUMO_FIELDS.map((field) => [field, fieldSchema])) as Record<
    (typeof SUUMO_FIELDS)[number],
    typeof fieldSchema
  >,
);

export const extractionResponseSchema = z.object({
  record: suumoRecordSchema,
  notes: z.array(z.string()).default([]),
});

export const checkResponseSchema = z.object({
  result: z.string(),
  issues: z.array(z.string()).default([]),
});

export const descriptionResponseSchema = z.object({
  description: z.string(),
});
