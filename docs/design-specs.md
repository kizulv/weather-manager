# 🎨 Design Specifications: Weather Manager

Dựa trên phong cách **Công nghệ, Hiện đại (Tech/Dark Mode)**. 
Bản spec này được thiết kế ưu tiên sử dụng `shadcn/ui` và `Tailwind CSS`.

## 🎨 Color Palette (Dark Theme)
| Name | Tailwind Class | Hex / Value | Usage |
|------|----------------|-------------|-------|
| Background | `bg-slate-950` | `#020617` | Main app background (Dark Navy) |
| Surface | `bg-slate-900` | `#0f172a` | Cards, Modals, Sidebar (Slate) |
| Surface Hover | `bg-slate-800` | `#1e293b` | Hover states on cards/rows |
| Primary (Accent) | `bg-cyan-500` | `#06b6d4` | Buttons, Active tabs, glowing effects |
| Secondary | `bg-indigo-500`| `#6366f1` | Secondary buttons, gradients |
| Text Primary | `text-slate-50`| `#f8fafc` | Main headings and text |
| Text Muted | `text-slate-400`| `#94a3b8` | Subtitles, labels, axis charts |
| **Status Colors**| | | |
| Temperature (Hot)| `text-orange-500`| `#f97316` | |
| Temperature (Cold)|`text-blue-400` | `#60a5fa` | |
| Humidity | `text-cyan-400` | `#22d3ee` | |
| Light | `text-yellow-400`| `#facc15` | |
| Rain/Alert | `text-rose-500` | `#f43f5e` | |
| Success/Active| `text-emerald-400`|`#34d399` | HA Trigger Active State |

## 📝 Typography
Sử dụng **Inter** (mặc định của Next.js/Tailwind).

| Element | Size (Tailwind) | Weight | Usage |
|---------|-----------------|--------|-------|
| H1 (Page Title) | `text-3xl` | `font-bold` | "Dashboard", "Settings" |
| H2 (Section) | `text-xl` | `font-semibold` | "Current Weather", "Triggers" |
| Card Value | `text-4xl` | `font-bold` | `32°C`, `75%` |
| Body Text | `text-base` | `font-normal` | Paragraphs, descriptions |
| Small / Label| `text-sm` | `font-medium` | Chart labels, table headers |

## 📐 Borders & Shadows (Glassmorphism Effect)
- **Borders:** Sử dụng viền rất mỏng và tối màu: `border border-slate-800`.
- **Card Radius:** `rounded-xl` (12px) cho tất cả các thẻ Card và Modal.
- **Button Radius:** `rounded-md` (6px) chuẩn shadcn.
- **Shadows:** 
  - Thẻ bình thường: `shadow-md`
  - Thẻ được focus / Hover (Cảm giác nổi lên): `shadow-lg shadow-cyan-500/10` (Hiệu ứng phát sáng nhẹ - Glow).

## 📱 Breakpoints (Responsive)
- **Mobile (`< 768px`)**: Layout 1 cột kéo dài. Sidebar ẩn vào Menu Hamburger. Các thẻ thông số xếp chồng lên nhau.
- **Tablet (`md: 768px`)**: Layout 2 cột cho các thẻ thông số.
- **Desktop (`lg: 1024px+`)**: Layout Grid rộng. Sidebar cố định bên trái (w-64).

## 🖼️ Component Specs Đặc Biệt

### 1. Weather Metric Card (Thẻ thông số)
- **Cấu trúc:** Icon ở góc trên trái, Label ở trên, Value to ở giữa, Trend (Tăng/giảm so với hôm qua) ở dưới.
- **Chất liệu:** Nền `bg-slate-900`, viền `border-slate-800/50`.
- **Hiệu ứng:** Khi hover `hover:border-cyan-500/50` và transform nhẹ.

### 2. History Line Chart (Biểu đồ)
- **Thư viện:** Recharts + Giao diện bọc của shadcn Chart.
- **Đường biểu diễn:** Sử dụng nét cong mượt `type="monotone"`.
- **Màu sắc nét vẽ:** Dùng Gradient dưới đường vẽ (StrokeUrl) tạo cảm giác Neon hiện đại.
- Không đường lưới dọc (Grid lines), chỉ lưới ngang mờ `stroke-slate-800`.

### 3. Smart Trigger Card (Thẻ quy luật)
- **Bố cục:** Bên trái là tên và Icon logic (If/Then). Bên phải là cái Switch (Bật/tắt) của shadcn.
- **Màu trạng thái:** Nếu Switch đang bật (Active) -> Viền thẻ có màu `border-emerald-500/30`. Nếu tắt -> `border-slate-800`.

## ⏳ Trạng thái Loading & Empty
- **Loading:** Không dùng Spinner xoay vòng tròn. Bắt buộc dùng **Skeleton** (shadcn) chớp nháy màu `bg-slate-800` để giữ nguyên layout khi API đang gọi.
- **Empty Triggers:** Một hình ảnh placeholder dạng line-art màu xám nhạt ở giữa kèm dòng chữ "Bạn chưa cài đặt Trigger nào" và nút bấm nổi bật "+ Thêm mới".
