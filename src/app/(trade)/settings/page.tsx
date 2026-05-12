export default function SettingsPage() {
  return (
    <main className="app-shell">
      <div className="toolbar">
        <span className="toolbar-title">Settings</span>
        <a className="toolbar-link" href="/dashboard">Dashboard</a>
      </div>
      <div className="settings-grid">
        <section className="panel">
          <div className="panel-head">MT5 Bridge</div>
          <div className="panel-body">
            <table className="form-table">
              <tbody>
                <tr><td>Bridge URL</td><td>http://127.0.0.1:8765</td></tr>
                <tr><td>Default symbol</td><td>BTCUSD</td></tr>
                <tr><td>Default timeframe</td><td>M1</td></tr>
              </tbody>
            </table>
          </div>
        </section>
        <section className="panel">
          <div className="panel-head">Bot</div>
          <div className="panel-body">
            Thuật toán giao dịch chưa được cắm. Route trade hiện chỉ dry-run và không gửi lệnh sang Exness.
          </div>
        </section>
      </div>
    </main>
  );
}

