# 💡 BRIEF: Quản lý thời tiết

**Ngày tạo:** 2026-03-22
**Brainstorm cùng:** User

---

## 1. VẤN ĐỀ CẦN GIẢI QUYẾT

Người dùng cần theo dõi dữ liệu thời tiết thực tế từ các cảm biến cá nhân và tự động hóa các thiết bị gia dụng (thông qua Home Assistant) dựa trên các điều kiện thời tiết thực tế tại địa phương.

## 2. GIẢI PHÁP ĐỀ XUẤT

Xây dựng một Web App sử dụng Next.js và shadcn/ui để:

- Tổng hợp và hiển thị dữ liệu từ các cảm biến đo nhiệt độ, độ ẩm, ánh sáng, mưa.
- Kết nối trực tiếp với Home Assistant để điều khiển thiết bị dựa trên các quy tắc thông minh (Smart Triggers).

## 3. ĐỐI TƯỢNG SỬ DỤNG

- **Dành cho:** Người dùng cá nhân yêu thích Smart Home, cần tối ưu hóa việc điều khiển thiết bị theo điều kiện môi trường thực tế.

## 4. NGHIÊN CỨU & DỮ LIỆU

- **Nguồn dữ liệu:** API Server tại `https://api.pcthanh.com`
- **Tài liệu API:** `https://api.pcthanh.com/docs`
- **Trường dữ liệu chính:** `temperature`, `humidity`, `lightIntensity`, `isRaining`, `deviceId`, `location`, `time`.

## 5. TÍNH NĂNG

### 🚀 MVP (Bắt buộc có):

- [ ] **Đăng nhập và lấy token:** Sử dụng chung tài khoản của api.pcthanh.com để lấy token, các dữ liệu này sẽ được lưu trong .env
- [ ] **Dashboard đa thiết bị:** Lọc và hiển thị dữ liệu theo từng thiết bị riêng biệt.
- [ ] **Tóm tắt thông tin:** Xem dữ liệu hiện tại, thống kê 7 ngày và 24 giờ qua.
- [ ] **Biểu đồ nhiệt độ:** Biểu đồ đường (Line Chart) theo dõi biến động trong 24h.
- [ ] **Cấu hình Home Assistant:** Trang cài đặt riêng để lưu URL và Token của HA.
- [ ] **Thẻ Card riêng của mỗi trigger:** Được hiển thị trên dashboard dưới dạng thẻ card, bấm vào sẽ hiển thị dialog (shadcn ui) để cài đặt, sửa chi tiết.
- [ ] **Smart Triggers (Bộ so khớp):**
  - Cho phép tạo quy tắc theo logic: `if (condition) then (action)`.
  - Ví dụ: Bật máy nước nóng lúc 14h nếu nhiệt độ trung bình 3h qua <= 25°C.

### 🎁 Phase 2 (Mở rộng):

- [ ] **Phân loại thiết bị:** Đánh dấu thiết bị Trong nhà (Indoor) / Ngoài trời (Outdoor).
- [ ] **Giao diện tùy biến:** Module hiển thị riêng biệt cho từng loại thiết bị.
- [ ] **Bản đồ/Danh sách:** Quản lý đa thiết bị trên trực quan hơn.

## 6. ƯỚC TÍNH SƠ BỘ

- **Độ phức tạp:** Trung bình (Nghiêng về xử lý logic tính toán trung bình dữ liệu và kết nối API bên thứ 3).
- **Rủi ro:** Bảo mật Token Home Assistant, tính ổn định của API cảm biến.

## 7. BƯỚC TIẾP THEO

→ Chạy `/plan` để lên thiết kế kỹ thuật chi tiết (Database, API endpoints, Task coding).
