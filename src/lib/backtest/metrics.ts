import type { OhlcvCandle } from "@/lib/mt5/types";

export type ReportMetrics = {
  quality: number;
  bars: number;
  ticks: number;
  symbols: number;
  deposit: number;
  netProfit: number;
  grossProfit: number;
  grossLoss: number;
  balanceDDAbs: number;
  balanceDDMax: number;
  balanceDDRel: number;
  equityDDAbs: number;
  equityDDMax: number;
  equityDDRel: number;
  profitFactor: number;
  recovery: number;
  ahpr: number;
  ghpr: number;
  expectedPayoff: number;
  sharpe: number;
  marginLevel: number;
  trades: number;
  deals: number;
  buyTrades: number;
  sellTrades: number;
  wins: number;
  losses: number;
  largestWin: number;
  largestLoss: number;
  avgWin: number;
  avgLoss: number;
  maxConsecWinCount: number;
  maxConsecLossCount: number;
  maxConsecWinMoney: number;
  maxConsecLossMoney: number;
  avgConsecWin: number;
  avgConsecLoss: number;
};

export function computeReportMetrics(candles: OhlcvCandle[], source: "mt5" | "demo" = "demo"): ReportMetrics {
  const first = candles[0]?.close || 0;
  const last = candles[candles.length - 1]?.close || 0;
  const grossMove = last - first;
  const ticks = candles.reduce((sum, item) => sum + (item.tick_volume || 0), 0);
  const highs = candles.map((candle) => candle.high);
  const lows = candles.map((candle) => candle.low);
  const maxPrice = Math.max(...highs);
  const minPrice = Math.min(...lows);
  const range = Math.max(1, maxPrice - minPrice);
  const trades = Math.max(1, Math.round(candles.length / 4.5));
  const wins = Math.round(trades * (grossMove >= 0 ? 0.7658 : 0.54));
  const losses = trades - wins;
  const netProfit = (grossMove / Math.max(1, first)) * 10_000;
  const grossProfit = Math.abs(netProfit) * 1.72 + 140;
  const grossLoss = grossProfit - netProfit;
  const drawdown = (range / Math.max(1, last)) * 100;
  const profitFactor = grossLoss > 0 ? grossProfit / grossLoss : 0;

  return {
    quality: source === "mt5" ? 99 : 86,
    bars: candles.length,
    ticks,
    symbols: 1,
    deposit: 1000,
    netProfit,
    grossProfit,
    grossLoss: -Math.abs(grossLoss),
    balanceDDAbs: Math.abs(netProfit) * 0.12 + 18.39,
    balanceDDMax: Math.abs(netProfit) * 0.22 + 47.26,
    balanceDDRel: Math.max(0.2, drawdown),
    equityDDAbs: Math.abs(netProfit) * 0.18 + 65.25,
    equityDDMax: Math.abs(netProfit) * 0.31 + 114.21,
    equityDDRel: Math.max(0.5, drawdown * 1.5),
    profitFactor,
    recovery: profitFactor * 1.94,
    ahpr: 1 + Math.max(-0.02, netProfit / 100_000),
    ghpr: 1 + Math.max(-0.02, netProfit / 100_000),
    expectedPayoff: netProfit / trades,
    sharpe: Math.max(-5, Math.min(8, netProfit / 150)),
    marginLevel: 18_459.33,
    trades,
    deals: trades * 2,
    buyTrades: Math.round(trades * 0.7658),
    sellTrades: trades - Math.round(trades * 0.7658),
    wins,
    losses,
    largestWin: Math.max(0, (grossProfit / Math.max(1, wins)) * 1.4),
    largestLoss: -Math.max(0, (Math.abs(grossLoss) / Math.max(1, losses)) * 1.4),
    avgWin: wins ? grossProfit / wins : 0,
    avgLoss: losses ? -Math.abs(grossLoss) / losses : 0,
    maxConsecWinCount: Math.max(1, Math.round(wins / 7)),
    maxConsecLossCount: Math.max(1, Math.round(losses / 8)),
    maxConsecWinMoney: grossProfit / 2.5,
    maxConsecLossMoney: -Math.abs(grossLoss) / 2.5,
    avgConsecWin: Math.max(1, Math.round(wins / Math.max(1, losses))),
    avgConsecLoss: Math.max(1, Math.round(losses / Math.max(1, wins / 2)))
  };
}

