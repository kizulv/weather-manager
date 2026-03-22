# System Architecture Overview

## Overview
Ứng dụng Weather Manager là một hệ thống theo dõi thời tiết và tự động hóa thiết bị dựa trên Next.js (App Router).

## Tech Stack
- **Frontend**: Next.js, React 19, Tailwind CSS v4, shadcn/ui.
- **State Management**: Zustand (Auth, Triggers, Settings).
- **Data Fetching**: SWR (Devices, Weather History).
- **Visuals**: Recharts (Weather trends).
- **Communication**: Axios (Internal API & Proxy).

## Core Components

### 1. API Proxy Layer (`/api/ha`)
Đóng vai trò là trạm trung chuyển bảo mật. Trình duyệt gửi yêu cầu không kèm Token (hoặc Token tạm) tới Proxy, Proxy sẽ sử dụng Secret Token từ Environment Variables hoặc Store để gọi trực tiếp tới Home Assistant.

### 2. Logic Engine & Provider
`LogicEngineProvider` chạy ngầm mỗi 60 giây để quét dữ liệu thời tiết của toàn bộ thiết bị. `runTriggerLogic` sẽ so khớp dữ liệu này với danh sách Trigger của người dùng để ra quyết định điều khiển thiết bị qua HA Service.

### 3. Data Flow
```mermaid
graph TD
    User((User)) -->|Browser| Dashboard[Dashboard UI]
    Dashboard -->|Hook useWeather| SWR[SWR Cache]
    SWR -->|Fetch| WeatherAPI[Weather API Service]
    
    Logic[Logic Engine] -->|Interval 1m| Proxy[API Proxy /api/ha]
    Proxy -->|Secure Call| HA[Home Assistant]
    
    TriggerStore[Zustand Store] -->|Rules| Logic
```
