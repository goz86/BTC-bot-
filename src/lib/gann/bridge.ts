import { BRIDGE_GAP_SECONDS, BRIDGE_HOUR, DAY_SECONDS } from "./template";
import type { GannSlot } from "./slots";

export type BridgeResult = {
  output: GannSlot[];
  isConsecutive: boolean;
  gap: number;
  hasGap: boolean;
  shouldBridge: boolean;
  first: number;
  lastPrev: number;
};

export function applyBridge(
  slotsToday: GannSlot[],
  slotsPrev: GannSlot[],
  dayToday: number,
  dayPrev: number
): BridgeResult {
  const isConsecutive = dayToday - dayPrev === DAY_SECONDS;
  const first = slotsToday[0]?.ts ?? dayToday;
  const lastPrev = slotsPrev[slotsPrev.length - 1]?.ts ?? dayPrev;
  const gap = first - lastPrev;
  const hasGap = gap >= BRIDGE_GAP_SECONDS;
  const shouldBridge = isConsecutive && hasGap;
  const output = shouldBridge
    ? [{ ts: dayToday + BRIDGE_HOUR * 3600, hour: BRIDGE_HOUR, source: "bridge" as const }, ...slotsToday]
    : [...slotsToday];

  return { output, isConsecutive, gap, hasGap, shouldBridge, first, lastPrev };
}

