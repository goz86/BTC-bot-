"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { computeReportMetrics, type ReportMetrics } from "@/lib/backtest/metrics";
import type { BridgeResult, GannSlot } from "@/lib/gann";
import { computeSRN } from "@/lib/gann/srn";
import type { OhlcvCandle, OhlcvResponse } from "@/lib/mt5/types";
import { GannChart } from "./GannChart";
import { ReportTable } from "./ReportTable";
import { SlotTable } from "./SlotTable";
import { formatNumber } from "./format";

type SlotsResponse = {
  ok: boolean;
  mod: number;
  slots: GannSlot[];
  bridge: BridgeResult;
};

export function DashboardClient() {
  const [symbol, setSymbol] = useState("BTCUSD");
  const [timeframe, setTimeframe] = useState("M1");
  const [limit, setLimit] = useState(500);
  const [status, setStatus] = useState("Chưa kết nối MT5 bridge");
  const [statusOk, setStatusOk] = useState(false);
  const [utc, setUtc] = useState("--:--:--");
  const [candles, setCandles] = useState<OhlcvCandle[]>([]);
  const [source, setSource] = useState<"mt5" | "demo">("demo");
  const [slots, setSlots] = useState<GannSlot[]>([]);
  const [bridge, setBridge] = useState<BridgeResult | null>(null);
  const [mod, setMod] = useState(Number.NaN);

  const loadSlots = useCallback(async () => {
    const response = await fetch("/api/gann-slots", { cache: "no-store" });
    const payload = (await response.json()) as SlotsResponse;
    setSlots(payload.slots || []);
    setBridge(payload.bridge || null);
    setMod(payload.mod);
  }, []);

  const loadCandles = useCallback(
    async (mode: "auto" | "demo" = "auto") => {
      const params = new URLSearchParams({
        symbol,
        timeframe,
        limit: String(limit),
        source: mode
      });

      setStatus(mode === "demo" ? "Đang tải dữ liệu mẫu..." : "Đang tải dữ liệu MT5...");
      const response = await fetch(`/api/ohlcv?${params.toString()}`, { cache: "no-store" });
      const payload = (await response.json()) as OhlcvResponse & { warning?: string };
      setCandles(payload.candles || []);
      setSource(payload.source);
      setStatusOk(payload.source === "mt5" && !payload.warning);
      setStatus(payload.warning ? `Dữ liệu mẫu: ${payload.warning}` : payload.source === "mt5" ? `Đã kết nối MT5: ${payload.symbol} ${payload.timeframe}` : "Dữ liệu mẫu, chưa kết nối MT5");
    },
    [limit, symbol, timeframe]
  );

  useEffect(() => {
    loadSlots();
  }, [loadSlots]);

  useEffect(() => {
    loadCandles("auto");
  }, [loadCandles]);

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setUtc(`${String(now.getUTCHours()).padStart(2, "0")}:${String(now.getUTCMinutes()).padStart(2, "0")}:${String(now.getUTCSeconds()).padStart(2, "0")}`);
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const srn = useMemo(() => computeSRN(candles), [candles]);
  const metrics: ReportMetrics | null = useMemo(() => (candles.length ? computeReportMetrics(candles, source) : null), [candles, source]);
  const lastPrice = candles[candles.length - 1]?.close;

  return (
    <div className="app-shell">
      <div className="toolbar">
        <span className="toolbar-title">JINIL BTCUSD - Next.js MT5 Bot Shell</span>
        <label className="field">
          Symbol <input value={symbol} onChange={(event) => setSymbol(event.target.value.toUpperCase())} />
        </label>
        <label className="field">
          Timeframe
          <select value={timeframe} onChange={(event) => setTimeframe(event.target.value)}>
            <option>M1</option>
            <option>M5</option>
            <option>M15</option>
            <option>M30</option>
            <option>H1</option>
          </select>
        </label>
        <label className="field">
          Nến <input type="number" min={50} max={5000} value={limit} onChange={(event) => setLimit(Number(event.target.value || 500))} />
        </label>
        <button onClick={() => loadCandles("auto")}>Tải dữ liệu MT5</button>
        <button onClick={() => loadCandles("demo")}>Dùng dữ liệu mẫu</button>
        <a className="toolbar-link" href="/risk">Risk</a>
        <a className="toolbar-link" href="/settings">Settings</a>
      </div>

      <div className="status-line">
        <div>Trạng thái</div>
        <div className={statusOk ? "status-ok" : "status-warn"}>{status}</div>
        <div>Cập nhật UTC</div>
        <div>{utc}</div>
      </div>

      <div className="main-grid">
        <section className="panel">
          <div className="panel-head">
            <span>
              {symbol} {timeframe} - {candles.length || limit} nến gần nhất
            </span>
            <span>Giá: {lastPrice ? formatNumber(lastPrice) : "--"}</span>
          </div>
          <div className="chart-box">
            <GannChart candles={candles} slots={slots} srn={srn} />
          </div>
        </section>

        <SlotTable slots={slots} mod={mod} bridge={bridge} />
      </div>

      {metrics ? <ReportTable metrics={metrics} /> : null}

      <div className="footer-note">
        Khung đã sẵn sàng: dữ liệu MT5/Exness qua bridge, slot Gann, SRN, report, API risk/trade dry-run. Thuật toán entry/exit sẽ cắm vào phase sau.
      </div>
    </div>
  );
}

