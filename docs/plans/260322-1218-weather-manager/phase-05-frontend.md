# Phase 05: Frontend UI (Dashboard)
Status: ⬜ Pending
Dependencies: Phase 02, Phase 03

## Objective
Hoàn thiện giao diện chính trang Dashboard nơi người dùng có thể xem nhanh mọi thứ về cảm biến thời tiết.

## Requirements
### Functional
- Hiển thị danh sách thiết bị. Hỗ trợ Card / Tag đánh dấu In-door / Out-door.
- Tóm tắt thông số trực tiếp (KPI Cards): Nhiệt độ mới nhất, độ ẩm, v.v...
- Tóm tắt 7 ngày, trung bình 24h bằng Line Chart (`recharts`).
- Thiết kế riêng theo thiết bị (Bấm thẻ A ra thông số A, bấm thẻ B ra thông số B).

### Non-Functional
- Responsive cho điện thoại (Rất quan trọng cho Smart Home users).
- Thẩm mỹ: Glassmorphism nhẹ nếu có thể, darkmode support.

## Implementation Steps
1. [ ] Xây dựng Layout tổng với Sidebar hoặc Top Navigation: `src/components/layout/main-layout.tsx`.
2. [ ] Chia Layout: Widget thời tiết hiện tại `src/components/dashboard/current-weather-widget.tsx`.
3. [ ] Tạo biểu đồ LineChart bằng Recharts cho History Data `src/components/dashboard/history-chart-widget.tsx`.
4. [ ] Tạo module phân loại thiết bị (Tab selector Giữa Trong nhà và Ngoài trời).
5. [ ] Tổng hợp tất cả vào `src/app/page.tsx` và gắn data fetching từ SWR.

## Files to Create/Modify
- `src/components/layout/main-layout.tsx`
- `src/components/dashboard/*`
- `src/app/page.tsx`

## Test Criteria
- [ ] Nhìn thấy Dashboard thân thiện trên Mobile (375px) và Desktop (1440px).
- [ ] Biểu đồ đổi theo từng thiết bị được chọn.

---
Next Phase: Phase 06 - Integration & Testing
