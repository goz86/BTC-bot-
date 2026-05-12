export type OhlcvCandle = {
  time: number;
  iso?: string;
  open: number;
  high: number;
  low: number;
  close: number;
  tick_volume?: number;
  spread?: number;
  real_volume?: number;
};

export type OhlcvResponse = {
  ok: boolean;
  source: "mt5" | "demo";
  symbol: string;
  timeframe: string;
  limit: number;
  count: number;
  candles: OhlcvCandle[];
  error?: string;
};

export type Mt5Health = {
  ok: boolean;
  mt5_connected: boolean;
  error?: string;
  hint?: string;
};

