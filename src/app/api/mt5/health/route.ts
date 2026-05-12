import { NextResponse } from "next/server";
import { getMt5Health } from "@/lib/mt5/client";

export async function GET() {
  try {
    return NextResponse.json(await getMt5Health());
  } catch (error) {
    return NextResponse.json({
      ok: false,
      mt5_connected: false,
      error: error instanceof Error ? error.message : "Không kết nối được MT5 bridge",
      hint: "Chạy .\\start-mt5-bridge.ps1 sau khi mở MT5 và đăng nhập Exness."
    });
  }
}

