# Changelog

Dự án Weather Manager - Theo dõi và Tự động hóa thời tiết.

## [2026-03-22] - Phase 05 & Audit Fixes
### Added
- **Dashboard UI**: Giao diện Dashboard hoàn chỉnh với thẻ KPI thời tiết và biểu đồ Recharts.
- **Landing Page**: Trang chủ phong cách Dark Mode/Glassmorphism rực rỡ.
- **API Proxy**: Route `/api/ha` để bảo mật Token HA.
- **Logic Engine**: Tích hợp vòng lặp kiểm tra Trigger tự động (1 phút/lần).

### Changed
- Cập nhật `haService` để gọi qua Proxy thay vì gọi trực tiếp.
- Tối ưu hóa class CSS Tailwind v4 (`bg-linear-to-r`, `h-75`, v.v.).

### Fixed
- Lỗi rò rỉ Token HA ở phía Client.
- Lỗi thuộc tính `lastUpdated` không tồn tại trong `WeatherData` ở script test.
- Kích hoạt lại Logic Engine bị comment nhầm.

## [Trước đó]
- Phase 01: Setup môi trường & Project structure.
- Phase 02: Authentication cơ bản & Core setup.
- Phase 03: Service kết nối Weather API & Home Assistant.
- Phase 04: Xây dựng bộ máy Trigger Logic & UI quản lý.
