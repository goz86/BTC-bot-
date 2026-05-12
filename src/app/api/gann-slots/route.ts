import { NextRequest, NextResponse } from "next/server";
import { applyBridge, getSlotsForDay, getUtcMidnightTs } from "@/lib/gann";
import { DAY_SECONDS } from "@/lib/gann/template";

export async function GET(request: NextRequest) {
  const ts = Number(request.nextUrl.searchParams.get("dayTs"));
  const dayMidnight = Number.isFinite(ts) && ts > 0 ? ts : getUtcMidnightTs();
  const prevMidnight = dayMidnight - DAY_SECONDS;
  const today = getSlotsForDay(dayMidnight);
  const prev = getSlotsForDay(prevMidnight);
  const bridge = applyBridge(today.slots, prev.slots, dayMidnight, prevMidnight);

  return NextResponse.json({
    ok: true,
    dayMidnight,
    mod: today.mod,
    slots: bridge.output,
    bridge
  });
}

