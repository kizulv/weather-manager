# Phase 06: Integration & Testing
Status: ⬜ Pending
Dependencies: Phase 04, Phase 05

## Objective
Kiểm thử toàn bộ luồng dữ liệu (Data Flow) từ API, qua UI đến Logic Engine và xuất tín hiệu HA, chuẩn bị cho bản phát hành đầu tiên (Production Build).

## Requirements
### Functional
- Toàn bộ tính năng từ Phase 01 đến 05 phải hoạt động liên mạch mà không có lỗi Console báo đỏ.
- Triggers hoạt động chính xác với Mock Data (vượt ngưỡng hoặc dưới ngưỡng).

### Non-Functional
- Code được chuẩn hóa qua ESLint và Prettier.
- Chạy qua build (`npm run build`) thành công không lỗi type (TypeScript).

## Implementation Steps
1. [ ] Cấu hình Mock Data để kiểm tra giới hạn bảng màu hiển thị, biểu đồ khi dữ liệu thay đổi cực đoan.
2. [ ] Test luồng Login -> Fetch Data -> Hiển thị Dashboard -> Thay đổi Triggers.
3. [ ] Viết UnitTest bằng Jest (Tùy chọn) cho file `src/lib/logic-engine.ts` để chắc chắn logic trigger đúng đắn.
4. [ ] Chạy `npm run build` và `npm run start` để kiểm tra bản production.

## Test Criteria
- [ ] Chạy thủ công (Manual Test) đạt kết quả tốt trên PC và Điện thoại.
- [ ] Code build thành công ra thư mục `.next`.

---
End of Plan
