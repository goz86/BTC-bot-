import { NextRequest, NextResponse } from "next/server";
import { getDefaultRiskStatus } from "@/lib/risk/status";
import type { TradeExecuteRequest, TradeExecuteResponse } from "@/lib/trade/types";

export async function POST(request: NextRequest) {
  const payload = (await request.json().catch(() => ({}))) as TradeExecuteRequest;
  const risk = getDefaultRiskStatus();
  const dryRun = payload.dryRun !== false || risk.mode === "dry-run";

  const response: TradeExecuteResponse = {
    ok: true,
    accepted: dryRun,
    dryRun,
    request: payload,
    message: dryRun
      ? "Dry-run: lệnh chỉ được ghi nhận, chưa gửi sang MT5/Exness."
      : "Giao dịch thật đang bị khóa bởi risk gate."
  };

  return NextResponse.json(response);
}

