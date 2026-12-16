import crypto from "node:crypto";
import { SUUMO_FIELDS, type SuumoRecord } from "./types";

const spreadsheetId = "1kyCCXKNgLMa5RvU39wuJIpek84pNbmDqI7L4Wok4tTw";
const goldSheet = "正解データ_人間入力";

function base64Url(value: string | Buffer) {
  return Buffer.from(value).toString("base64url");
}

async function getAccessToken() {
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");
  if (!email || !privateKey) {
    throw new Error("Google Sheets読み取り用のサービスアカウント認証が未設定です。GOOGLE_SERVICE_ACCOUNT_EMAILとGOOGLE_PRIVATE_KEYを設定してください。");
  }

  const now = Math.floor(Date.now() / 1000);
  const header = base64Url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claim = base64Url(JSON.stringify({
    iss: email,
    scope: "https://www.googleapis.com/auth/spreadsheets.readonly",
    aud: "https://oauth2.googleapis.com/token",
    iat: now,
    exp: now + 3600,
  }));
  const unsigned = `${header}.${claim}`;
  const signer = crypto.createSign("RSA-SHA256");
  signer.update(unsigned);
  const assertion = `${unsigned}.${signer.sign(privateKey, "base64url")}`;

  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion }),
  });
  const body = await response.json();
  if (!response.ok) throw new Error(`Google認証エラー (${response.status}): ${body.error_description || "不明なエラー"}`);
  return body.access_token as string;
}

export async function readGoldRecord(propertyName: string, room: string): Promise<SuumoRecord | undefined> {
  const token = await getAccessToken();
  const range = `'${goldSheet}'!A1:AD1000`;
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values:batchGet?majorDimension=ROWS&ranges=${encodeURIComponent(range)}`;
  const response = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
  const body = await response.json();
  if (!response.ok) throw new Error(`Google Sheets読み取りエラー (${response.status}): ${body.error?.message || "不明なエラー"}`);

  const rows = body.valueRanges?.[0]?.values || [];
  const headers = rows[0] || [];
  const nameIndex = headers.indexOf("物件名");
  const roomIndex = headers.indexOf("号室");
  const found = rows.slice(1).find((row: string[]) => row[nameIndex] === propertyName && row[roomIndex] === room);
  if (!found) return undefined;

  return Object.fromEntries(SUUMO_FIELDS.map((field, index) => [field, String(found[index] ?? "")])) as SuumoRecord;
}
