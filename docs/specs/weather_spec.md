# 📋 TECH SPEC: Weather Manager

## 1. Executive Summary
Ứng dụng Web quản lý thời tiết cá nhân, giao tiếp với API `api.pcthanh.com` để cung cấp Dashboard giám sát thời gian thực. Đặc biệt, hệ thống tích hợp "Smart Triggers" giao tiếp với Home Assistant để tạo các kịch bản tự động hóa nhà thông minh bằng cách sử dụng các chỉ số thời tiết.

## 2. User Stories
### Giai đoạn 1 (MVP)
- **Quản trị viên (User):** Tôi muốn đăng nhập bằng tài khoản của `api.pcthanh.com`.
- **Quản trị viên:** Tôi muốn xem nhiệt độ, độ ẩm, ánh sáng hiện tại từ thiết bị của tôi một cách trực quan để biết ngay lúc này bên ngoài/trong nhà thời tiết ra sao.
- **Quản trị viên:** Tôi muốn xem biểu đồ thay đổi nhiệt độ trong 24h để đánh giá xu hướng thời tiết.
- **Quản trị viên:** Tôi muốn cài đặt hệ thống để gửi lệnh tới Home Assistant (Ví dụ: tắt máy sưởi) khi nhiệt độ trên 25 độ C.

### Giai đoạn 2 (Mở rộng)
- **Quản trị viên:** Tôi muốn dán nhãn các thiết bị (Trong nhà, Ngoài sân) để giao diện hiển thị hợp lý hơn.
- **Quản trị viên:** Tôi muốn quản lý nhiều thiết bị cùng một lúc.

## 3. Architecture & Data Flow
- **Frontend Stack:** Next.js (App Router), React, Tailwind CSS, shadcn/ui.
- **Data Fetching:** Axios, SWR (hoặc React Query).
- **Backend API:** Sử dụng trực tiếp `api.pcthanh.com`.
- **Home Assistant:** Tích hợp gọi REST API trực tiếp từ Client (hoặc qua Next.js Server Actions để giấu token nếu cần).

### Sơ đồ Logic (Triggers)
\`\`\`mermaid
graph TD
    A[SWR Hook Fetch Data] --> B{Có dữ liệu mới?}
    B -- Yes --> C[Logic Engine]
    C --> D{So sánh với Config Triggers}
    D -- Điều kiện sai --> E[Chờ lần sau]
    D -- Điều kiện đúng --> F[Gọi Home Assistant Call Service API]
    F --> G[Cập nhật UI Card Trigger status]
\`\`\`

## 4. API Contract & Data Schema (Dự kiến)
- Các endpoint đã xác nhận: `/login`, `/weather/current`, `/weather/history`.
- Schema Trigger (Lưu Local/Client):
    ```json
    {
       "id": "123-abc",
       "name": "Bật bơm nước",
       "sensor": "temperature",
       "operator": ">",
       "threshold": 35,
       "action": {
          "entity_id": "switch.water_pump",
          "service": "turn_on"
       },
       "active": true
    }
    ```

## 5. UI Components (Design System)
- \`layout\`: Sidebar navigation / Topbar cho Mobile.
- \`weather-card\`: Hiển thị icon thời tiết (Mưa/Nắng), số liệu to rõ.
- \`history-chart\`: Line chart 24h từ Recharts.
- \`trigger-card\`: Thể hiện rule, có nút bật/tắt (Toggle) nhanh.
- \`trigger-dialog\`: Modal thêm mới/sửa quy luật.
- \`settings-form\`: Form lưu Token HA.

## 6. Security Considerations
- JWT Token của `api.pcthanh.com` nên lưu an toàn.
- Home Assistant Token là cực kỳ nhạy cảm -> Yêu cầu người dùng tạo Long-Lived Access Token riêng để dùng cho App. Cân nhắc gọi HA từ Next.js Server Route thay vì gọi trực tiếp từ Client để Token không hiển thị trên Network Browser Tab.
