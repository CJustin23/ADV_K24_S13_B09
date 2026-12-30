# Báo cáo bài tập S13 Bài 09 - Tách phần lịch ra file riêng

## 1. Danh sách đường API và trường hợp chưa có test (trước khi bổ sung)

| STT | Đường API / Trường hợp | Trạng thái trước khi thêm test | Đã chọn viết test? |
|---|---|---|---|
| 1 | `GET /api/health` trả về `200 {ok: true}` | Chưa có test | Có (`tests/characterization.api.test.js`) |
| 2 | `GET /api/rooms` không truyền `?date=...` trả về danh sách phòng không có `bookedSlots` | Chưa có test | Có (`tests/characterization.api.test.js`) |
| 3 | `GET /api/bookings?owner=...` lọc danh sách lịch theo `owner` | Chưa có test | Có (`tests/characterization.api.test.js`) |
| 4 | `GET /api/unknown` (đường `/api/*` không tồn tại) trả về `404` | Chưa có test | Có (`tests/characterization.api.test.js`) |
| 5 | `POST /api/bookings` lặp hàng tuần khi tất cả các tuần đều trùng lịch (`409`) | Chưa có test | Chưa |
| 6 | `PATCH /api/bookings/:id/cancel` với JSON lỗi (`400`) | Chưa có test | Chưa |

## 2. So sánh số test trước và sau

- **Trước khi thêm characterization test:** 27 test (3 suites, 27 pass, 0 fail).
- **Sau khi thêm characterization test (trước refactor):** 31 test (4 suites, 31 pass, 0 fail).
- **Sau khi refactor tách `server/bookings.js`:** 31 test (4 suites, 31 pass, 0 fail).

## 3. Danh sách file thay đổi trong commit refactor

- `server/bookings.js` (tạo mới: chứa `handleBookingRoutes` xử lý `GET /api/bookings`, `POST /api/bookings`, `PATCH|POST /api/bookings/:id/cancel`, `PATCH /api/bookings/:id/reschedule`).
- `server/index.js` (cập nhật: gọi `handleBookingRoutes`, bỏ mã xử lý lịch đặt nội tuyến).
- Không có file test nào bị sửa trong commit refactor.
