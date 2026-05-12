import { NextRequest, NextResponse } from "next/server";
import { computeReportMetrics } from "@/lib/backtest/metrics";
import type { OhlcvCandle } from "@/lib/mt5/types";

export async function POST(request: NextRequest) {
  const body = (await request.json().catch(() => ({}))) as {
    candles?: OhlcvCandle[];
    source?: "mt5" | "demo";
  };
  const candles = body.candles || [];

  if (!candles.length) {
    return NextResponse.json({ ok: false, error: "Thiếu candles để backtest" }, { status: 400 });
  }

  return NextResponse.json({
    ok: true,
    mode: "dry-run",
    metrics: computeReportMetrics(candles, body.source || "demo"),
    note: "Backtest route hiện mới là khung report. Thuật toán entry/exit sẽ cắm ở phase sau."
  });
}

