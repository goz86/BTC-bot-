import type { OhlcvCandle, OhlcvResponse } from "./types";

export function buildDemoCandles(symbol = "BTCUSD", timeframe = "M1", limit = 500): OhlcvResponse {
  const candles: OhlcvCandle[] = [];
  const end = Math.floor(Date.now() / 60_000) * 60;
  const start = end - (limit - 1) * 60;
  let price = 68_200;

  for (let i = 0; i < limit; i += 1) {
    const wave = Math.sin(i / 11) * 145 + Math.cos(i / 37) * 250;
    const drift = i * 1.8;
    const open = price;
    const close = 67_800 + wave + drift + Math.sin(i / 3) * 55;
    const high = Math.max(open, close) + 35 + Math.abs(Math.sin(i * 1.3)) * 65;
    const low = Math.min(open, close) - 35 - Math.abs(Math.cos(i * 1.1)) * 65;
    const tick_volume = 850 + Math.round(Math.abs(Math.sin(i / 7)) * 3200);

    candles.push({ time: start + i * 60, open, high, low, close, tick_volume });
    price = close;
  }

  return {
    ok: true,
    source: "demo",
    symbol,
    timeframe,
    limit,
    count: candles.length,
    candles
  };
}

