import type { OhlcvCandle } from "@/lib/mt5/types";

export type SrnLevel = {
  type: "S" | "R" | "N";
  label: string;
  price: number;
};

export function computeSRN(candles: OhlcvCandle[], lookback = 160): SrnLevel[] {
  if (!candles.length) return [];

  const recent = candles.slice(-Math.min(lookback, candles.length));
  const high = Math.max(...recent.map((candle) => candle.high));
  const low = Math.min(...recent.map((candle) => candle.low));
  const last = candles[candles.length - 1]?.close ?? 0;

  return [
    { type: "R", label: "Kháng cự", price: high },
    { type: "N", label: "Trung tính", price: last },
    { type: "S", label: "Hỗ trợ", price: low }
  ];
}

