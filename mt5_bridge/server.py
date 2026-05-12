from __future__ import annotations

import json
import sys
from datetime import datetime, timezone
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from typing import Any
from urllib.parse import parse_qs, urlparse

HOST = "127.0.0.1"
PORT = 8765
DEFAULT_SYMBOL = "BTCUSD"
DEFAULT_TIMEFRAME = "M1"
DEFAULT_LIMIT = 500

TIMEFRAMES = {
    "M1": "TIMEFRAME_M1",
    "M5": "TIMEFRAME_M5",
    "M15": "TIMEFRAME_M15",
    "M30": "TIMEFRAME_M30",
    "H1": "TIMEFRAME_H1",
    "H4": "TIMEFRAME_H4",
    "D1": "TIMEFRAME_D1",
}


def json_response(handler: BaseHTTPRequestHandler, status: int, payload: dict[str, Any]) -> None:
    data = json.dumps(payload, ensure_ascii=False).encode("utf-8")
    handler.send_response(status)
    handler.send_header("Content-Type", "application/json; charset=utf-8")
    handler.send_header("Access-Control-Allow-Origin", "*")
    handler.send_header("Access-Control-Allow-Methods", "GET, OPTIONS")
    handler.send_header("Access-Control-Allow-Headers", "Content-Type")
    handler.send_header("Cache-Control", "no-store")
    handler.send_header("Content-Length", str(len(data)))
    handler.end_headers()
    handler.wfile.write(data)


def load_mt5():
    try:
        import MetaTrader5 as mt5  # type: ignore
    except ImportError as exc:
        raise RuntimeError(
            "Chưa cài Python package MetaTrader5. Chạy: pip install -r requirements.txt"
        ) from exc

    return mt5


def ensure_mt5():
    mt5 = load_mt5()
    if not mt5.initialize():
        code, message = mt5.last_error()
        raise RuntimeError(f"Không kết nối được MT5 terminal: {code} {message}")
    return mt5


def parse_int(params: dict[str, list[str]], key: str, default: int, min_value: int, max_value: int) -> int:
    raw = params.get(key, [str(default)])[0]
    try:
        value = int(raw)
    except ValueError:
        return default
    return max(min_value, min(max_value, value))


def get_timeframe(mt5: Any, value: str) -> Any:
    key = value.upper()
    attr = TIMEFRAMES.get(key)
    if not attr:
        raise ValueError(f"Timeframe không hỗ trợ: {value}")
    return getattr(mt5, attr)


def rates_to_candles(rates: Any) -> list[dict[str, Any]]:
    candles: list[dict[str, Any]] = []
    if rates is None:
        return candles

    for row in rates:
        open_time = int(row["time"])
        candles.append(
            {
                "time": open_time,
                "iso": datetime.fromtimestamp(open_time, tz=timezone.utc).isoformat(),
                "open": float(row["open"]),
                "high": float(row["high"]),
                "low": float(row["low"]),
                "close": float(row["close"]),
                "tick_volume": int(row["tick_volume"]),
                "spread": int(row["spread"]),
                "real_volume": int(row["real_volume"]),
            }
        )
    return candles


class Handler(BaseHTTPRequestHandler):
    server_version = "JINILMT5Bridge/0.1"

    def log_message(self, fmt: str, *args: Any) -> None:
        sys.stderr.write("[%s] %s\n" % (self.log_date_time_string(), fmt % args))

    def do_OPTIONS(self) -> None:
        json_response(self, 204, {})

    def do_GET(self) -> None:
        parsed = urlparse(self.path)
        params = parse_qs(parsed.query)

        try:
            if parsed.path == "/health":
                self.handle_health()
            elif parsed.path == "/ohlcv":
                self.handle_ohlcv(params)
            elif parsed.path == "/tick":
                self.handle_tick(params)
            elif parsed.path == "/symbols":
                self.handle_symbols(params)
            else:
                json_response(self, 404, {"ok": False, "error": "Endpoint không tồn tại"})
        except Exception as exc:
            json_response(self, 500, {"ok": False, "error": str(exc)})

    def handle_health(self) -> None:
        try:
            mt5 = ensure_mt5()
            terminal = mt5.terminal_info()
            account = mt5.account_info()
            payload = {
                "ok": True,
                "mt5_connected": True,
                "terminal": terminal._asdict() if terminal else None,
                "account": account._asdict() if account else None,
            }
            mt5.shutdown()
            json_response(self, 200, payload)
        except Exception as exc:
            json_response(
                self,
                200,
                {
                    "ok": False,
                    "mt5_connected": False,
                    "error": str(exc),
                    "hint": "Mở MT5 terminal, đăng nhập broker, rồi chạy lại bridge.",
                },
            )

    def handle_ohlcv(self, params: dict[str, list[str]]) -> None:
        symbol = params.get("symbol", [DEFAULT_SYMBOL])[0].upper()
        timeframe_name = params.get("timeframe", [DEFAULT_TIMEFRAME])[0].upper()
        limit = parse_int(params, "limit", DEFAULT_LIMIT, 1, 5000)

        mt5 = ensure_mt5()
        timeframe = get_timeframe(mt5, timeframe_name)

        if not mt5.symbol_select(symbol, True):
            code, message = mt5.last_error()
            mt5.shutdown()
            raise RuntimeError(f"Không bật được symbol {symbol}: {code} {message}")

        rates = mt5.copy_rates_from_pos(symbol, timeframe, 0, limit)
        if rates is None:
            code, message = mt5.last_error()
            mt5.shutdown()
            raise RuntimeError(f"Không lấy được OHLCV: {code} {message}")

        candles = rates_to_candles(rates)
        mt5.shutdown()
        json_response(
            self,
            200,
            {
                "ok": True,
                "source": "mt5",
                "symbol": symbol,
                "timeframe": timeframe_name,
                "limit": limit,
                "count": len(candles),
                "candles": candles,
            },
        )

    def handle_tick(self, params: dict[str, list[str]]) -> None:
        symbol = params.get("symbol", [DEFAULT_SYMBOL])[0].upper()
        mt5 = ensure_mt5()
        if not mt5.symbol_select(symbol, True):
            code, message = mt5.last_error()
            mt5.shutdown()
            raise RuntimeError(f"Không bật được symbol {symbol}: {code} {message}")
        tick = mt5.symbol_info_tick(symbol)
        mt5.shutdown()
        if not tick:
            raise RuntimeError(f"Không lấy được tick cho {symbol}")
        json_response(self, 200, {"ok": True, "source": "mt5", "symbol": symbol, "tick": tick._asdict()})

    def handle_symbols(self, params: dict[str, list[str]]) -> None:
        query = params.get("q", ["BTC"])[0]
        mt5 = ensure_mt5()
        symbols = mt5.symbols_get(f"*{query}*")
        mt5.shutdown()
        items = []
        for symbol in symbols or []:
            info = symbol._asdict()
            items.append({"name": info.get("name"), "path": info.get("path"), "description": info.get("description")})
        json_response(self, 200, {"ok": True, "query": query, "symbols": items[:200]})


def main() -> None:
    httpd = ThreadingHTTPServer((HOST, PORT), Handler)
    print(f"MT5 bridge đang chạy tại http://{HOST}:{PORT}")
    print(f"Mặc định: /ohlcv?symbol={DEFAULT_SYMBOL}&timeframe={DEFAULT_TIMEFRAME}&limit={DEFAULT_LIMIT}")
    httpd.serve_forever()


if __name__ == "__main__":
    main()

