export type RiskStatus = {
  mode: "dry-run" | "demo" | "live";
  tradingEnabled: boolean;
  killSwitch: boolean;
  maxDailyLossPct: number;
  maxConsecutiveLosses: number;
  maxPositionUsd: number;
  message: string;
};

export function getDefaultRiskStatus(): RiskStatus {
  return {
    mode: "dry-run",
    tradingEnabled: false,
    killSwitch: true,
    maxDailyLossPct: 2,
    maxConsecutiveLosses: 3,
    maxPositionUsd: 500,
    message: "Khung bot đang khóa giao dịch thật. Chỉ bật sau khi thuật toán và risk test pass."
  };
}

