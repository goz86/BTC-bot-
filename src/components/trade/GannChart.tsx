"use client";

import { useEffect, useRef } from "react";
import type { GannSlot } from "@/lib/gann";
import type { SrnLevel } from "@/lib/gann/srn";
import type { OhlcvCandle } from "@/lib/mt5/types";
import { formatNumber, formatUtcTime } from "./format";

type GannChartProps = {
  candles: OhlcvCandle[];
  slots: GannSlot[];
  srn: SrnLevel[];
};

function cssVar(name: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

export function GannChart({ candles, slots, srn }: GannChartProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !candles.length) return;

    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));

    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const width = rect.width;
    const height = rect.height;
    const pad = { left: 48, right: 64, top: 12, bottom: 24 };
    const plotW = width - pad.left - pad.right;
    const plotH = height - pad.top - pad.bottom;
    const high = Math.max(...candles.map((candle) => candle.high), ...srn.map((level) => level.price));
    const low = Math.min(...candles.map((candle) => candle.low), ...srn.map((level) => level.price));
    const firstTime = candles[0]?.time ?? 0;
    const lastTime = candles[candles.length - 1]?.time ?? firstTime + 1;
    const timeSpan = Math.max(1, lastTime - firstTime);
    const priceToY = (price: number) => pad.top + ((high - price) / Math.max(1, high - low)) * plotH;
    const timeToX = (time: number) => pad.left + ((time - firstTime) / timeSpan) * plotW;

    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = "#ececec";
    ctx.fillStyle = "#666";
    ctx.font = "11px Tahoma";
    ctx.textAlign = "right";
    for (let i = 0; i <= 5; i += 1) {
      const y = pad.top + (plotH / 5) * i;
      const price = high - ((high - low) / 5) * i;
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(width - pad.right, y);
      ctx.stroke();
      ctx.fillText(formatNumber(price, 0), width - 8, y + 4);
    }

    srn.forEach((level) => {
      const y = priceToY(level.price);
      ctx.save();
      ctx.setLineDash([5, 4]);
      ctx.strokeStyle = level.type === "R" ? cssVar("--resist") : level.type === "S" ? cssVar("--support") : "#888";
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(width - pad.right, y);
      ctx.stroke();
      ctx.fillStyle = ctx.strokeStyle;
      ctx.textAlign = "left";
      ctx.fillText(`${level.type}: ${formatNumber(level.price, 0)}`, pad.left + 4, y - 4);
      ctx.restore();
    });

    slots.forEach((slot) => {
      if (slot.ts < firstTime || slot.ts > lastTime) return;
      const x = timeToX(slot.ts);
      ctx.strokeStyle = slot.source === "bridge" ? cssVar("--red") : cssVar("--slot");
      ctx.beginPath();
      ctx.moveTo(x, pad.top);
      ctx.lineTo(x, pad.top + plotH);
      ctx.stroke();
      ctx.fillStyle = ctx.strokeStyle;
      ctx.textAlign = "center";
      ctx.fillText(formatUtcTime(slot.ts), x, height - 7);
    });

    const candleW = Math.max(1, Math.min(5, (plotW / candles.length) * 0.7));
    candles.forEach((candle) => {
      const x = timeToX(candle.time);
      const openY = priceToY(candle.open);
      const closeY = priceToY(candle.close);
      const highY = priceToY(candle.high);
      const lowY = priceToY(candle.low);
      const up = candle.close >= candle.open;
      ctx.strokeStyle = up ? "#0b9b66" : "#d6475c";
      ctx.fillStyle = ctx.strokeStyle;
      ctx.beginPath();
      ctx.moveTo(x, highY);
      ctx.lineTo(x, lowY);
      ctx.stroke();
      ctx.fillRect(x - candleW / 2, Math.min(openY, closeY), candleW, Math.max(1, Math.abs(closeY - openY)));
    });
  }, [candles, slots, srn]);

  return <canvas ref={canvasRef} style={{ display: "block", width: "100%", height: "100%" }} />;
}

