# Phase 04: Triggers & Logic Engine
Status: ⬜ Pending
Dependencies: Phase 03

## Objective
Xây dựng "não bộ" của ứng dụng: Smart Triggers - Hệ thống thu thập cài đặt điều kiện và kích hoạt tín hiệu vào HA khi điều kiện thỏa mãn.

## Requirements
### Functional
- Giao diện CRUD (Tạo, Sửa, Xóa) cho quy luật (Triggers).
- Hỗ trợ chọn điều kiện: Thông số (Nhiệt độ/Độ ẩm/Ánh sáng/Mưa), Toán tử (>, <, ==), và Giá trị.
- Hỗ trợ chọn hành động HA: Entity ID cần gọi, Dịch vụ cần thực thi (turn_on, turn_off).
- Card Trigger chi tiết hiển thị trên Dashboard. Bấm vào thể hiện Modal thiết lập thay đổi (Dialog shadcn).
    
### Non-Functional
- Lưu cấu hình Trigger ở mức trình duyệt hoặc Backend (Nếu API pcthanh.com hỗ trợ meta-data, nếu ko thì local storage trước).
- Hàm chạy ngầm định kỳ (setInterval ở client hoặc Worker) để kiểm tra dữ liệu hiện tại so với Triggers.

## Implementation Steps
1. [ ] Thiết kế dữ liệu mẫu (JSON Config) cho 1 Trigger.
    - VD: `{ id: 1, name: "Bóng râm", condition: { type: "temperature", operator: ">", value: 35 }, action: { entityId: "switch.sun", service: "turn_off" } }`
2. [ ] Tạo Component `src/components/triggers/trigger-card.tsx` hiển thị rules.
3. [ ] Xây dựng Modal (Dialog) Form quản lý việc thêm và sửa `src/components/triggers/trigger-form-modal.tsx`.
4. [ ] Lập trình logic kiểm tra `src/lib/logic-engine.ts` - So khớp Payload Data thời tiết mới nhất vào cấu hình, và kích hoạt `ha.service`.

## Files to Create/Modify
- `src/types/trigger.ts`
- `src/components/triggers/trigger-list.tsx`
- `src/components/triggers/trigger-card.tsx`
- `src/components/triggers/trigger-form-modal.tsx`
- `src/lib/logic-engine.ts`
- `src/hooks/use-triggers.ts`

## Test Criteria
- [ ] Thêm một bộ logic trigger thành công.
- [ ] Có thể click chỉnh sửa trigger trong Dialog.
- [ ] Giả lập dữ liệu vượt ngưỡng -> Log console "Trigger Kích hoạt".

---
Next Phase: Phase 05 - Frontend UI (Dashboard)
