import { getDefaultRiskStatus } from "@/lib/risk/status";

export default function RiskPage() {
  const risk = getDefaultRiskStatus();

  return (
    <main className="app-shell">
      <div className="toolbar">
        <span className="toolbar-title">Risk Dashboard</span>
        <a className="toolbar-link" href="/dashboard">Dashboard</a>
      </div>
      <div className="settings-grid">
        <section className="panel">
          <div className="panel-head">Cổng rủi ro</div>
          <div className="panel-body">
            <table className="mini-table">
              <tbody>
                <tr><td>Mode</td><td>{risk.mode}</td></tr>
                <tr><td>Trading enabled</td><td>{risk.tradingEnabled ? "Có" : "Không"}</td></tr>
                <tr><td>Kill switch</td><td>{risk.killSwitch ? "ĐANG BẬT" : "TẮT"}</td></tr>
                <tr><td>Max daily loss</td><td>{risk.maxDailyLossPct}%</td></tr>
                <tr><td>Max consecutive losses</td><td>{risk.maxConsecutiveLosses}</td></tr>
                <tr><td>Max position</td><td>${risk.maxPositionUsd}</td></tr>
              </tbody>
            </table>
          </div>
        </section>
        <section className="panel">
          <div className="panel-head">Kill switch</div>
          <div className="panel-body">{risk.message}</div>
        </section>
      </div>
    </main>
  );
}

