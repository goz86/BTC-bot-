# JINIL BTCUSD MT5 Bot Shell

Repo hiện có 2 lớp:

- `index.html`: prototype tĩnh kiểu MT5 Strategy Tester report.
- `src/`: khung Next.js App Router để phát triển bot thật.

## Luồng chạy

```txt
Exness MT5 terminal -> mt5_bridge/server.py -> Next.js API -> React UI
```

## Cấu hình mặc định

- Symbol: `BTCUSD`
- Timeframe: `M1`
- Số nến: `500`
- Bridge URL: `http://127.0.0.1:8765`

## Chạy Next.js

```powershell
cd C:\Users\junwi\Desktop\bot
npm install
npm run dev
```

Mở:

```txt
http://localhost:3000/dashboard
```

Khi chưa cài MT5, dashboard tự dùng dữ liệu mẫu.

## Sau khi cài MT5

1. Mở MT5, đăng nhập tài khoản broker.
2. Bật symbol `BTCUSD` trong Market Watch.
3. Chạy bridge:

```powershell
cd C:\Users\junwi\Desktop\bot
.\start-mt5-bridge.ps1
```

4. Chạy Next.js rồi mở:

```txt
http://localhost:3000/dashboard
```

Nếu broker dùng symbol khác như `BTCUSDm` hoặc `BTCUSD.r`, nhập symbol đó vào ô `Symbol` trên toolbar rồi bấm `Tải dữ liệu MT5`.

## Ghi chú an toàn

Route `trade/execute` hiện chỉ dry-run. Chưa có thuật toán và chưa gửi lệnh thật sang Exness.
