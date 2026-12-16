import { NextResponse } from "next/server";
import { processGrandCity } from "@/lib/suumo/process-one";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// 明示的に ENABLE_SUUMO_API=true を設定した環境でのみ有効にする（既定は無効）。
const isSuumoApiEnabled = () => process.env.ENABLE_SUUMO_API === "true";

export async function POST() {
  if (!isSuumoApiEnabled()) return new NextResponse("Not found", { status: 404 });
  try {
    return NextResponse.json(await processGrandCity());
  } catch (error) {
    const message = error instanceof Error ? error.message : "処理に失敗しました。";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
