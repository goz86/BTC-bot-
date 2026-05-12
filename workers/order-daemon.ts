export type DaemonSignal = {
  symbol: string;
  side: "BUY" | "SELL";
  slotTs: number;
};

export async function handleSignal(signal: DaemonSignal) {
  return {
    ok: true,
    dryRun: true,
    signal,
    message: "Order daemon placeholder: chưa gửi lệnh sang MT5/Exness."
  };
}

if (require.main === module) {
  console.log("Order daemon placeholder. Trading is locked by default.");
}

