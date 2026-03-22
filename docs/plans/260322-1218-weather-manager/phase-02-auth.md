# Phase 02: Authentication & Core Setup
Status: ✅ Complete
Dependencies: Phase 01

## Objective
Xây dựng luồng đăng nhập sử dụng API của `api.pcthanh.com` và lưu trữ Token an toàn để sử dụng cho các yêu cầu mạng tiếp theo.

## Requirements
### Functional
- Form đăng nhập (Email/Password) kết nối đến `api.pcthanh.com/login`.
- Xử lý và lưu trữ JWT Token trả về vào HttpOnly Cookie hoặc LocalStorage an toàn.
- Quản lý trạng thái đăng nhập toàn cục (Zustand hoặc React Context).
- Tạo trang Login Route (`/login`) và Route bảo vệ (Protected Route) cho app chính (`/`).

### Non-Functional
- Có loading state khi đang đăng nhập.
- Hiển thị Toast Message (shadcn/ui) khi báo lỗi hoặc thành công.
- Tái sử dụng Axios instance với interceptor chèn Authorization Header.

## Implementation Steps
1. [ ] Cài đặt `axios` và `js-cookie` (nếu dùng cookie).
2. [ ] Tạo file `src/lib/api-client.ts` chứa cấu hình Axios instance cơ bản.
3. [ ] Tạo service `src/services/auth.service.ts` cho các gọi API đăng nhập.
4. [ ] Khởi tạo Context hoặc Store (Zustand) tại `src/store/auth.store.ts`.
5. [ ] Tạo trang `/login` với UI Form của shadcn.
6. [ ] Tạo component Higher Order Component (HOC) hoặc Middleware ở `middleware.ts` để chặn người chưa đăng nhập.

## Files to Create/Modify
- `src/lib/api-client.ts`
- `src/services/auth.service.ts`
- `src/store/auth.store.ts`
- `src/app/login/page.tsx`
- `src/components/auth/login-form.tsx`
- `src/middleware.ts` (Next.js middleware)

## Test Criteria
- [x] Gửi thông tin đúng, đăng nhập thành công và chuyển hướng về `/`.
- [x] Token được gửi kèm trong header của các request sau.

---
Next Phase: Phase 03 - Services (API & HA)
