# Phase 01: Project Setup
Status: ✅ Complete
Dependencies: None

## Objective
Khởi tạo dự án Next.js, cài đặt các thư viện cần thiết (shadcn/ui, tailwind, recharts) và thiết lập cấu trúc thư mục chuẩn.

## Requirements
### Functional
- Dự án Next.js chạy thành công ở môi trường dev.
- Các component cơ bản của shadcn/ui (Button, Card, Dialog, Input, Form, Select, Tabs) được cài đặt.

### Non-Functional
- Cấu trúc thư mục rõ ràng (components, lib, hooks, services, app).
- Tích hợp ESLint, Prettier.
- Có sẵn file `.env.example`.

## Implementation Steps
1. [ ] Khởi tạo Next.js App Router với TypeScript: `npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"`
2. [ ] Khởi tạo shadcn/ui: `npx shadcn-ui@latest init`
3. [ ] Cài đặt các component shadcn UI cần thiết.
4. [ ] Cài đặt `recharts` cho biểu đồ, `lucide-react` cho icons, `date-fns` để xử lý thời gian.
5. [ ] Cài đặt `zustand` cho quản lý state (nếu cần quản lý token HA global) hoặc dùng Context API + LocalStorage.
6. [ ] Cài đặt `swr` hoặc `@tanstack/react-query` cho việc fetch dữ liệu API.
7. [ ] Thiết lập cấu trúc thư mục `src/` và dọn dẹp file mặc định.
8. [ ] Tạo file `.env.example`.

## Files to Create/Modify
- `/src/app/layout.tsx` - Thiết lập font, dark mode provider.
- `/src/app/page.tsx` - Dọn dẹp landing page mặc định.
- `.env.example` - Template các biến môi trường.

## Test Criteria
- [x] Chạy `npm run dev` không lỗi.
- [x] Hiển thị được UI cơ bản (ví dụ 1 button của shadcn/ui).

---
Next Phase: Phase 02 - Authentication & Core Setup
