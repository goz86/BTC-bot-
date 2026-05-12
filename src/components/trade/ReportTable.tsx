import type { ReportMetrics } from "@/lib/backtest/metrics";
import { formatInt, formatNumber } from "./format";

function row(a = "", b = "", c = "", d = "", e = "", f = "") {
  return (
    <tr>
      <td>{a}</td>
      <td className="value">{b}</td>
      <td>{c}</td>
      <td className="value">{d}</td>
      <td>{e}</td>
      <td className="value">{f}</td>
    </tr>
  );
}

export function ReportTable({ metrics }: { metrics: ReportMetrics }) {
  return (
    <div className="report-wrap">
      <table className="report">
        <colgroup>
          <col style={{ width: "18%" }} />
          <col style={{ width: "14%" }} />
          <col style={{ width: "18%" }} />
          <col style={{ width: "14%" }} />
          <col style={{ width: "18%" }} />
          <col style={{ width: "18%" }} />
        </colgroup>
        <tbody>
          <tr>
            <td>History Quality</td>
            <td className="value">{formatNumber(metrics.quality, 0)}%</td>
            <td className="quality-cell" colSpan={4}>
              <div className="quality-bar">
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>
            </td>
          </tr>
          {row("Thanh", formatInt(metrics.bars), "Ticks", formatInt(metrics.ticks), "Symbols", formatInt(metrics.symbols))}
          {row("Tiền nạp ban đầu", formatNumber(metrics.deposit), "", "", "", "")}
          {row("Tổng lợi nhuận ròng", formatNumber(metrics.netProfit), "Số dư sụt giảm tuyệt đối", formatNumber(metrics.balanceDDAbs), "Tài sản sụt giảm tuyệt đối", formatNumber(metrics.equityDDAbs))}
          {row("Lợi nhuận ròng", formatNumber(metrics.grossProfit), "Số dư sụt giảm lớn nhất", `${formatNumber(metrics.balanceDDMax)} (${formatNumber(metrics.balanceDDRel)}%)`, "Tài sản sụt giảm lớn nhất", `${formatNumber(metrics.equityDDMax)} (${formatNumber(metrics.equityDDRel)}%)`)}
          {row("Mức lỗ ròng", formatNumber(metrics.grossLoss), "Số dư sụt giảm tương đối", `${formatNumber(metrics.balanceDDRel)}%`, "Tài sản sụt giảm tương đối", `${formatNumber(metrics.equityDDRel)}%`)}
          {row()}
          {row("Hệ số lợi nhuận", formatNumber(metrics.profitFactor), "Mức lợi nhuận mong muốn", formatNumber(metrics.expectedPayoff), "Mức ký quỹ", `${formatNumber(metrics.marginLevel)}%`)}
          {row("Hệ số phục hồi", formatNumber(metrics.recovery), "Tỷ số Sharpe", formatNumber(metrics.sharpe), "Z-Score", "")}
          {row("AHPR", `${formatNumber(metrics.ahpr, 4)} (${formatNumber((metrics.ahpr - 1) * 100)}%)`, "LR Correlation", "", "OnTester kết quả", "")}
          {row("GHPR", `${formatNumber(metrics.ghpr, 4)} (${formatNumber((metrics.ghpr - 1) * 100)}%)`, "LR Standard Error", "", "", "")}
          {row()}
          {row("Tổng số giao dịch", formatInt(metrics.trades), "Giao dịch bán (% thắng)", `${formatInt(metrics.sellTrades)} (${formatNumber((metrics.sellTrades / metrics.trades) * 100)}%)`, "Giao dịch mua (% thắng)", `${formatInt(metrics.buyTrades)} (${formatNumber((metrics.buyTrades / metrics.trades) * 100)}%)`)}
          {row("Tổng các lệnh", formatInt(metrics.deals), "Giao dịch có lãi (% trên tổng số)", `${formatInt(metrics.wins)} (${formatNumber((metrics.wins / metrics.trades) * 100)}%)`, "Giao dịch thua lỗ (% trên tổng số)", `${formatInt(metrics.losses)} (${formatNumber((metrics.losses / metrics.trades) * 100)}%)`)}
          {row("", "Lớn nhất", "giao dịch có lãi", formatNumber(metrics.largestWin), "giao dịch thua lỗ", formatNumber(metrics.largestLoss))}
          {row("", "Trung bình", "giao dịch có lãi", formatNumber(metrics.avgWin), "giao dịch thua lỗ", formatNumber(metrics.avgLoss))}
          {row("", "Lớn nhất", "thắng liên tiếp ($)", `${formatInt(metrics.maxConsecWinCount)} (${formatNumber(metrics.maxConsecWinMoney)})`, "mức lỗ liên tiếp ($)", `${formatInt(metrics.maxConsecLossCount)} (${formatNumber(metrics.maxConsecLossMoney)})`)}
          {row("", "Trung bình", "lần thắng liên tiếp", formatInt(metrics.avgConsecWin), "lỗ liên tiếp", formatInt(metrics.avgConsecLoss))}
        </tbody>
      </table>
    </div>
  );
}

