# Nhật ký giao việc

## 1. Lời giao đã dùng

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào |
|---|---|---|---|
| 1 | Giao agent liệt kê đường API và trường hợp chưa có test; chọn ít nhất ba, giao viết test cho hành vi hiện tại, commit. | Liệt kê 6 trường hợp chưa có test, tạo `tests/characterization.api.test.js` với 4 test (`GET /api/health`, `GET /api/rooms` không có `date`, `GET /api/bookings?owner=...`, `GET /api/unknown`), chạy `node --test` đạt 31/31 pass và commit trước khi refactor. | Chạy `node --test` thấy 31/31 pass, kiểm tra `git log -1` thấy commit chỉ thêm file test. |
| 2 | Giao tách các đường về lịch sang `server/bookings.js`. | Tạo `server/bookings.js` với hàm `handleBookingRoutes`, cập nhật `server/index.js` để gọi hàm này, chạy lại `node --test` đạt 31/31 pass. | Kiểm tra `git status` và `git diff --stat` thấy chỉ đổi `server/index.js` và thêm `server/bookings.js`, không sửa file test nào. |

## 2. Một chỗ agent làm lệch hoặc làm thiếu

Không thấy chỗ lệch: đã kiểm tra kết quả `node --test` (31/31 pass trước và sau refactor) và `git status` (không có file test nào bị sửa khi refactor).
