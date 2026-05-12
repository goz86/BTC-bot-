import { CYCLE_LENGTH, DAY_SECONDS, EPOCH_DAY, TMPL_CNT, TMPL_H, TMPL_OFF } from "./template";

export type SlotSource = "template" | "bridge";

export type GannSlot = {
  ts: number;
  hour: number;
  source: SlotSource;
};

export type SlotsForDay = {
  dayMidnightTs: number;
  dayIndex: number;
  mod: number;
  slots: GannSlot[];
};

function positiveMod(value: number, mod: number) {
  return ((value % mod) + mod) % mod;
}

export function getSlotsForDay(dayMidnightTs: number, epochDay = EPOCH_DAY): SlotsForDay {
  const dayIndex = Math.floor(dayMidnightTs / DAY_SECONDS) - epochDay;
  const mod = positiveMod(dayIndex, CYCLE_LENGTH);
  const offset = TMPL_OFF[mod];
  const count = TMPL_CNT[mod];
  const slots: GannSlot[] = [];

  for (let i = 0; i < count; i += 1) {
    const hour = TMPL_H[offset + i];
    slots.push({
      ts: dayMidnightTs + hour * 3600,
      hour,
      source: "template"
    });
  }

  return { dayMidnightTs, dayIndex, mod, slots };
}

export function getUtcMidnightTs(date = new Date()) {
  return Math.floor(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()) / 1000);
}

