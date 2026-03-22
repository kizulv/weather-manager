# 🎨 DESIGN: Weather Manager

Ngày tạo: 2026-03-22
Dựa trên: [SPECS.md](specs/weather_spec.md)

---

## 1. Cách Lưu Thông Tin (Client Data Schema)

Vì toàn bộ dữ liệu thời tiết được cung cấp từ `api.pcthanh.com`, ứng dụng của chúng ta chỉ cần quản lý trạng thái phiên đăng nhập (Token), cấu hình Home Assistant và danh sách các "Smart Triggers". Dữ liệu này sẽ được lưu trữ chủ yếu ở bộ nhớ tạm (State) hoặc LocalStorage của trình duyệt.

📦 **SƠ ĐỒ LƯU TRỮ (LOCAL):**

┌─────────────────────────────────────────────────────────────┐
│ 🔐 AUTH_STATE (Trạng thái đăng nhập) │
│ ├── JwtToken (Từ api.pcthanh.com) │
│ └── UserInfo (Hiển thị Avatar/Tên) │
└───────────────────────────┬─────────────────────────────────┘
│
▼
┌─────────────────────────────────────────────────────────────┐
│ 🏠 HA_CONFIG (Cấu hình Home Assistant) │
│ ├── HaUrl (Ví dụ: http://homeassistant.local:8123) │
│ └── HaToken (Long-lived access token) │
└───────────────────────────┬─────────────────────────────────┘
│ 1 cấu hình HA có thể chạy nhiều Trigger
▼
┌─────────────────────────────────────────────────────────────┐
│ ⚡ SMART_TRIGGERS (Luật Tự Động Hóa) │
│ ├── ID (Định danh riêng) │
│ ├── Tên (Ví dụ: "Bật sưởi khi trời lạnh") │
│ ├── ⚙️ Điều Kiện Khi Nào Chạy (Condition): │
│ │ ├── Thuộc tính (Nhiệt độ, Độ ẩm...) │
│ │ ├── Phép toán (>, <, ==) │
│ │ └── Giá trị (\d+) │
│ ├── 🔄 Hành Động Sẽ Làm (Action): │
│ │ ├── Tên thiết bị ở HA (entity_id) │
│ │ └── Lệnh điều khiển (turn_on / turn_off) │
│ └── Trạng thái (Bật/Tắt rule này) │
└─────────────────────────────────────────────────────────────┘

---

## 2. Danh Sách Màn Hình (UI Screens)

Dựa vào Spec, chúng ta có 3 trang chính và 1 cửa sổ phụ trợ:

| #   | Tên                            | Mục đích                                                                                                                                                                                                                                                                                                   |
| --- | ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 🔐 **Đăng nhập** (`/login`)    | Màn hình đầu tiên, yêu cầu User nhập tài khoản chung với `api.pcthanh.com`.                                                                                                                                                                                                                                |
| 2   | 🏠 **Dashboard** (`/weather`)  | Trang chủ xem tổng quan thời tiết, khi truy cập (`/`) tự động chuyển tới (`/weather`). Gồm 2 khu vực chính: <br> - Thẻ thông số hiện tại (Nhiệt/Ẩm/Cường độ ánh sáng/Trạng thái thời tiết (nắng, mưa, mây...)). <br> - Biểu đồ 24h & Thống kê 7 ngày. <br> - Nút lọc theo thiết bị (Trong nhà/Ngoài trời). |
| 3   | ⚙️ **Cài đặt** (`/settings`)   | Form nhập liệu URL và Token của Home Assistant.                                                                                                                                                                                                                                                            |
| 4   | ⚡ **Triggers Modal** (Dialog) | Một cửa sổ nổi (Popup) hiện lên giữa màn hình khi bấm thêm hay sửa quy luật Tự Động Hóa trên Dashboard.                                                                                                                                                                                                    |

---

## 3. Luồng Hoạt Động (User Journey)

🚶 **PHẦN 3: NGƯỜI DÙNG SẼ LÀM GÌ?**

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📍 HÀNH TRÌNH 1: Đăng nhập và xem thời tiết lần đầu
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1️⃣ Mở Web App → Hệ thống phát hiện chưa đăng nhập, chuyển sang trang Login.
2️⃣ Nhập Email & Mật khẩu. Bấm "Đăng nhập".
3️⃣ Hệ thống lưu Token vào local. Chuyển vào Dashboard (Trang Chủ).
4️⃣ Nhìn thấy thông số thời tiết mới nhất đang nhảy số, biểu đồ đổ dữ liệu cho thiết bị đầu tiên.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📍 HÀNH TRÌNH 2: Cài đặt lệnh tự động cho Home Assistant
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1️⃣ Mở app (đã đăng nhập) → Bấm Menu "Cài đặt" (Settings).
2️⃣ Nhập địa chỉ Home Assistant và Token. Bấm "Lưu thành công".
3️⃣ Quay lại Dashboard, bấm vào "+ Thêm Trigger". (Mở Cửa sổ nổi).
4️⃣ Cài đặt điều kiện: "Nếu Nhiệt độ < 20°C" thì "Kích hoạt Quạt Sưởi (turn_on)".
5️⃣ Bấm Lưu. Thấy một Thẻ (Card) Trigger mới hiện ra trên Dashboard với trạng thái "Đang bật".

---

## 4. Checklist Kiểm Tra & Test Cases

🧪 **PHẦN 4: CHUẨN BỊ BÀI KIỂM TRA**

### TC-01: Đăng nhập thành công và thất bại

Given: User ở trang `/login`.
When: Nhập sai tài khoản / Nhập đúng tài khoản.
Then:
✓ Báo lỗi Toast đỏ với form sai.
✓ Chuyển sang `/` thành công và thấy dữ liệu gọi từ API tải về.

### TC-02: Flow Cài đặt Home Assistant

Given: User ở trang `/settings`.
When: Nhập `http://ha.local:8123` và token giả định, bấm Lưu.
Then:
✓ Hệ thống hiển thị Toast "Lưu cấu hình thành công".
✓ Chuyển trang/F5 trang thông tin vẫn còn (Lưu local thành công).

### TC-03: Thêm Smart Trigger mới

Given: Đã ở trang Dashboard, có cấu hình HA.
When: Bấm "+", nhập thông tin: [Nhiệt độ] [>] [30] -> Action: [switch.fan] [turn_on]. Bấm Save.
Then:
✓ Modal tự đóng lại.
✓ Trên giao diện xuất hiện 1 Card Trigger mang tên rules vừa tạo.
✓ Switch bật tắt hoạt động bình thường trên Card.

### TC-04: Filter/Lọc thiết bị

Given: Ở trang chủ, API trả về 2 thiết bị: `Dev_A` (Ngoài sân) và `Dev_B` (Trong nhà).
When: Bấm vào Tab "Dev_B".
Then:
✓ Các thẻ thông số hiện tại (Current Weather) đổi thành thông số của Dev_B.
✓ Biểu đồ 24h chạy Animation đổi nét vẽ sang dữ liệu của Dev_B.

---

_Tạo bởi AWF 2.1 - Design Phase_
