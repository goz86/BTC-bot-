import type { Mt5Health, OhlcvResponse } from "./types";

const DEFAULT_BRIDGE_URL = "http://127.0.0.1:8765";

export function getMt5BridgeUrl() {
  return process.env.MT5_BRIDGE_URL || DEFAULT_BRIDGE_URL;
}

export async function getMt5Health(): Promise<Mt5Health> {
  const response = await fetch(`${getMt5BridgeUrl()}/health`, { cache: "no-store" });
  return response.json() as Promise<Mt5Health>;
}

export async function getMt5Ohlcv(symbol: string, timeframe: string, limit: number): Promise<OhlcvResponse> {
  const params = new URLSearchParams({
    symbol,
    timeframe,
    limit: String(limit)
  });

  const response = await fetch(`${getMt5BridgeUrl()}/ohlcv?${params.toString()}`, { cache: "no-store" });
  const payload = (await response.json()) as OhlcvResponse;

  if (!response.ok || !payload.ok) {
    throw new Error(payload.error || `MT5 bridge HTTP ${response.status}`);
  }

  return payload;
}

