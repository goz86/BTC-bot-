# Workers

Các worker này là khung cho phase sau. Không chạy order thật trong Next.js route handler.

- `slot-watcher.ts`: theo dõi slot Gann và tạo tín hiệu.
- `order-daemon.ts`: nhận tín hiệu đã qua risk gate và gửi lệnh qua MT5 bridge.

Hiện tại worker chỉ là placeholder để giữ kiến trúc đúng. Thuật toán entry/exit và execution thật sẽ được thêm sau.

