# Phase 03: Services (API & HA)
Status: ✅ Complete
Dependencies: Phase 02

## Objective
Xây dựng lớp Services xử lý việc lấy dữ liệu thời tiết thực tế từ API và thiết lập cấu hình kết nối tới Home Assistant (HA).

## Requirements
### Functional
- Lấy danh sách thiết bị và lấy dữ liệu mới nhất, dữ liệu lịch sử từ `api.pcthanh.com`.
- Giao diện Settings (Cài đặt) trên Dashboard để người dùng nhập Home Assistant URL và Long-Lived Access Token.
- Lưu cấu hình HA vào LocalStorage hoặc State quản lý.

### Non-Functional
- Có hàm retry cho API requests và error handling.
- Mock mảng Data cho quá trình phát triển UI nếu API chưa trả về kịp.

## Implementation Steps
1. [ ] Xây dựng `src/services/weather.service.ts` xử lý các Endpoint RESTFul:
    - `getDevices()`
    - `getCurrentWeather(deviceId)`
    - `getWeatherHistory(deviceId, range)`
2. [ ] Tạo Hook SWR hoặc React Query để fetch dữ liệu từ service: `src/hooks/use-weather.ts`.
3. [ ] Xây dựng tính năng Cài đặt Home Assistant `src/components/settings/ha-config.tsx`.
4. [ ] Viết hàm gọi HA API thử nghiệm: `src/services/ha.service.ts` (VD: Gửi thông báo test).

## Files to Create/Modify
- `src/services/weather.service.ts`
- `src/hooks/use-weather.ts`
- `src/services/ha.service.ts`
- `src/app/settings/page.tsx`
- `src/components/settings/ha-config.tsx`

## Test Criteria
- [x] Render JSON dữ liệu thời tiết giả/thật trên console thành công.
- [x] Nút "Test Connection" trên trang Cài đặt báo "Thành công" khi gọi đúng HA URL.

---
Next Phase: Phase 04 - Triggers & Logic Engine
