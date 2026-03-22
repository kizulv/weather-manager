import { NextResponse } from 'next/server';
import axios from 'axios';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { url, token, domain, service, entityId, serviceData, isTest } = body;

    const haUrl = url || process.env.NEXT_PUBLIC_HA_URL;
    const haToken = token || process.env.NEXT_PUBLIC_HA_TOKEN;

    if (!haUrl || !haToken) {
      return NextResponse.json(
        { success: false, message: 'Thiếu cấu hình Home Assistant (URL hoặc Token)' },
        { status: 400 }
      );
    }

    const baseUrl = haUrl.replace(/\/$/, '');
    
    // Nếu là test connection
    if (isTest) {
      const response = await axios.get(`${baseUrl}/api/`, {
        headers: {
          Authorization: `Bearer ${haToken}`,
          'Content-Type': 'application/json',
        },
        timeout: 5000,
      });

      if (response.data && response.data.message === 'API running.') {
        return NextResponse.json({ success: true, message: 'Kết nối Home Assistant thành công' });
      }
      return NextResponse.json({ success: false, message: 'Phản hồi không xác định từ HA' }, { status: 500 });
    }

    // Nếu là gọi service
    const payload = entityId ? { entity_id: entityId, ...serviceData } : serviceData;
    const response = await axios.post(
      `${baseUrl}/api/services/${domain}/${service}`,
      payload,
      {
        headers: {
          Authorization: `Bearer ${haToken}`,
          'Content-Type': 'application/json',
        },
      }
    );

    return NextResponse.json({ success: true, data: response.data });

  } catch (error: unknown) {
    const err = error as { response?: { data?: { message?: string }; status?: number }; message?: string };
    console.error('[API HA Error]:', err.response?.data || err.message);
    const status = err.response?.status || 500;
    const message = err.response?.data?.message || err.message || 'Lỗi kết nối Home Assistant';
    
    return NextResponse.json(
      { success: false, message: `Lỗi HA: ${message}` },
      { status }
    );
  }
}
