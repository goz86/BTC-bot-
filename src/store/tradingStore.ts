import { create } from "zustand";

type TradingState = {
  symbol: string;
  timeframe: string;
  limit: number;
  setSymbol: (symbol: string) => void;
  setTimeframe: (timeframe: string) => void;
  setLimit: (limit: number) => void;
};

export const useTradingStore = create<TradingState>((set) => ({
  symbol: "BTCUSD",
  timeframe: "M1",
  limit: 500,
  setSymbol: (symbol) => set({ symbol }),
  setTimeframe: (timeframe) => set({ timeframe }),
  setLimit: (limit) => set({ limit })
}));

