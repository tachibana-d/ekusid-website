import { NextResponse } from "next/server";
import { processGrandCity } from "@/lib/suumo/process-one";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST() {
  try {
    return NextResponse.json(await processGrandCity());
  } catch (error) {
    const message = error instanceof Error ? error.message : "処理に失敗しました。";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
