import { applyBridge, getSlotsForDay, getUtcMidnightTs } from "../src/lib/gann";
import { DAY_SECONDS } from "../src/lib/gann/template";

export function previewTodaySlots() {
  const today = getUtcMidnightTs();
  const yesterday = today - DAY_SECONDS;
  const todaySlots = getSlotsForDay(today);
  const prevSlots = getSlotsForDay(yesterday);
  return applyBridge(todaySlots.slots, prevSlots.slots, today, yesterday).output;
}

if (require.main === module) {
  console.log("Slot watcher placeholder. Slots:", previewTodaySlots());
}

