import fs from "node:fs/promises";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
const allowedFiles = new Set(["グランシティ新宿.png", "パークサイドレジデンス新宿.png", "ルミエール西新宿.png"]);
export const runtime = "nodejs";
export async function GET(request: NextRequest) {
  const file = request.nextUrl.searchParams.get("file") || "";
  if (!allowedFiles.has(file)) return new NextResponse("Not found", { status: 404 });
  const buffer = await fs.readFile(path.join(process.cwd(), "input", file));
  return new NextResponse(buffer, { headers: { "Content-Type": "image/png", "Cache-Control": "public, max-age=3600" } });
}
