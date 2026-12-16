import fs from "node:fs/promises";
import path from "node:path";

const getModel = () => process.env.OPENAI_MODEL || "gpt-5.6";

function requireApiKey() {
  const key = process.env.OPENAI_API_KEY;
  if (!key) {
    throw new Error("OPENAI_API_KEYが設定されていません。OpenAI APIキーを環境変数へ設定してください。");
  }
  return key;
}

async function callResponses(input: unknown, jsonSchema: unknown) {
  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${requireApiKey()}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: getModel(),
      input,
      text: {
        format: {
          type: "json_schema",
          name: "suumo_output",
          strict: true,
          schema: jsonSchema,
        },
      },
    }),
  });

  const body = await response.json();
  if (!response.ok) {
    throw new Error(`OpenAI APIエラー (${response.status}): ${body?.error?.message || "不明なエラー"}`);
  }
  if (!body.output_text) throw new Error("OpenAI APIから出力テキストを取得できませんでした。");
  return JSON.parse(body.output_text) as unknown;
}

async function imageDataUrl(fileName: string) {
  const filePath = path.join(process.cwd(), "input", fileName);
  const buffer = await fs.readFile(filePath);
  return `data:image/png;base64,${buffer.toString("base64")}`;
}

export async function analyzeImage(fileName: string, prompt: string, schema: unknown) {
  return callResponses(
    [{
      role: "user",
      content: [
        { type: "input_text", text: prompt },
        { type: "input_image", image_url: await imageDataUrl(fileName), detail: "high" },
      ],
    }],
    schema,
  );
}

export async function analyzeText(prompt: string, data: unknown, schema: unknown) {
  return callResponses(
    [{ role: "user", content: [{ type: "input_text", text: `${prompt}\n\n抽出済み情報:\n${JSON.stringify(data)}` }] }],
    schema,
  );
}
