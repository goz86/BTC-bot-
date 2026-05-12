export type TradeExecuteRequest = {
  symbol: string;
  side: "BUY" | "SELL";
  qty?: number;
  slotTs?: number;
  dryRun?: boolean;
};

export type TradeExecuteResponse = {
  ok: boolean;
  accepted: boolean;
  dryRun: boolean;
  message: string;
  request?: TradeExecuteRequest;
};

