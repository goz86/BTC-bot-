import type { BridgeResult, GannSlot } from "@/lib/gann";
import { formatNumber, formatUtcTime } from "./format";

export function SlotTable({ slots, mod, bridge }: { slots: GannSlot[]; mod: number; bridge: BridgeResult | null }) {
  const now = Math.floor(Date.now() / 1000);
  const next = slots.find((slot) => slot.ts >= now);

  return (
    <aside className="panel">
      <div className="panel-head">
        <span>Slot Gann hôm nay</span>
        <span>mod{Number.isFinite(mod) ? mod : "--"}</span>
      </div>
      <div className="panel-body">
        <table className="mini-table">
          <tbody>
            <tr>
              <th>UTC</th>
              <th>Loại</th>
              <th className="num">Giờ</th>
            </tr>
            {slots.map((slot) => (
              <tr key={`${slot.ts}-${slot.source}`}>
                <td>{formatUtcTime(slot.ts)}</td>
                <td>
                  {slot.source === "bridge" ? "Bắc cầu" : "Mẫu"}
                  {next?.ts === slot.ts ? " ← kế tiếp" : ""}
                </td>
                <td className="num">{slot.hour}:00</td>
              </tr>
            ))}
            {bridge ? (
              <tr>
                <td>Bắc cầu</td>
                <td>{bridge.shouldBridge ? "Có" : "Không"}</td>
                <td className="num">{formatNumber(bridge.gap / 3600, 1)}h</td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </aside>
  );
}

