import { NextRequest, NextResponse } from "next/server";
import { buildDemoCandles } from "@/lib/mt5/demo";
import { getMt5Ohlcv } from "@/lib/mt5/client";

export async function GET(request: NextRequest) {
  const search = request.nextUrl.searchParams;
  const symbol = (search.get("symbol") || "BTCUSD").toUpperCase();
  const timeframe = (search.get("timeframe") || "M1").toUpperCase();
  const limit = Math.max(50, Math.min(5000, Number(search.get("limit") || 500)));
  const source = search.get("source") || "auto";

  if (source === "demo") {
    return NextResponse.json(buildDemoCandles(symbol, timeframe, limit));
  }

  try {
    const payload = await getMt5Ohlcv(symbol, timeframe, limit);
    return NextResponse.json(payload);
  } catch (error) {
    const demo = buildDemoCandles(symbol, timeframe, limit);
    return NextResponse.json({
      ...demo,
      warning: error instanceof Error ? error.message : "Không lấy được dữ liệu MT5"
    });
  }
}

