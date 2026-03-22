import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Các đường dẫn cần được bảo vệ (Chỉ đăng nhập mới xem được)
const protectedRoutes = ['/weather', '/', '/settings'];

export function proxy(request: NextRequest) {
  const token = request.cookies.get('pcthanh_token')?.value;

  // Nếu là đường dẫn protected và không có token -> Redirect về `/login`
  if (!token && protectedRoutes.some((route) => request.nextUrl.pathname === route || request.nextUrl.pathname.startsWith(route))) {
    // Chỉ trừ login ra
    if (request.nextUrl.pathname !== '/login') {
      const loginUrl = new URL('/login', request.url);
      return NextResponse.redirect(loginUrl);
    }
  }

  // Nếu đã đăng nhập mà vẫn vào /login -> Chuyển hướng về `/weather`
  if (token && request.nextUrl.pathname === '/login') {
    const dashboardUrl = new URL('/weather', request.url);
    return NextResponse.redirect(dashboardUrl);
  }

  if (request.nextUrl.pathname === '/') {
    const dashboardUrl = new URL('/weather', request.url);
    return NextResponse.redirect(dashboardUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, sitemap.xml, robots.txt (metadata files)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)',
  ],
};
