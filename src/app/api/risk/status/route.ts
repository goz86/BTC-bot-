import { NextResponse } from "next/server";
import { getDefaultRiskStatus } from "@/lib/risk/status";

export async function GET() {
  return NextResponse.json({ ok: true, risk: getDefaultRiskStatus() });
}

