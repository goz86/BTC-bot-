# MT5 Bridge cho JINIL Bot Slot

Bridge này đọc dữ liệu từ terminal MetaTrader 5 đang chạy trên Windows và trả JSON cho giao diện `index.html`.

MVP mặc định:

- Symbol: `BTCUSD`
- Timeframe: `M1`
- Số nến: `500`
- Port: `8765`
- Chỉ đọc dữ liệu, không đặt lệnh

## Cài đặt sau khi đã cài MT5

```powershell
cd C:\Users\junwi\Desktop\bot\mt5_bridge
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python server.py
```

Mở kiểm tra:

```txt
http://127.0.0.1:8765/health
http://127.0.0.1:8765/ohlcv?symbol=BTCUSD&timeframe=M1&limit=500
```

## Lưu ý MT5

- Mở terminal MT5 và đăng nhập tài khoản broker trước khi chạy bridge.
- Nếu broker dùng tên khác như `BTCUSDm`, `BTCUSD.r`, hãy đổi symbol ở giao diện hoặc gọi endpoint với symbol đó.
- Vào Market Watch trong MT5, bật symbol BTC cần dùng.
- Dữ liệu bar của MT5 dùng thời gian UTC, phù hợp với slot engine hiện tại.

