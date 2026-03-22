# API Documentation

## Internal Proxy API

### POST `/api/ha`
Trạm trung chuyển dữ liệu tới Home Assistant.

**Request Body:**
```json
{
  "url": "string (optional)",
  "token": "string (optional)",
  "domain": "string (e.g. switch)",
  "service": "string (e.g. turn_on)",
  "entityId": "string (optional)",
  "serviceData": "object (optional)",
  "isTest": "boolean (kiểm tra connection)"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "string",
  "data": "object (kết quả từ HA)"
}
```

---

## External Weather API (Mock/Production)
Dữ liệu lấy từ `api.pcthanh.com`.

### GET `/weather/current?deviceId={id}`
Lấy thông tin thời tiết hiện tại.

### GET `/weather/history?deviceId={id}`
Lấy lịch sử thời tiết 24h.
