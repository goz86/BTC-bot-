export default function BacktestPage() {
  return (
    <main className="app-shell">
      <div className="toolbar">
        <span className="toolbar-title">Backtest</span>
        <a className="toolbar-link" href="/dashboard">Dashboard</a>
      </div>
      <div className="panel" style={{ marginTop: 4 }}>
        <div className="panel-head">Khung backtest</div>
        <div className="panel-body">
          Backtest engine route đã có tại <code>/api/backtest</code>. Phase sau sẽ thêm thuật toán entry/exit và streaming SSE.
        </div>
      </div>
    </main>
  );
}

