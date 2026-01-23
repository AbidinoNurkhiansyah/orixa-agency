
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { auth } from '@/lib/auth';

export async function middleware(request: NextRequest) {
    const session = await auth();
    const isLoggedIn = !!session?.user;
    const { pathname } = request.nextUrl;

    // 1. Redirect Rules untuk User yang SUDAH Login
    // Jika user sudah login dan mencoba akses halaman auth (login/register),
    // kembalikan mereka ke dashboard sesuai role.
    if (isLoggedIn && (pathname.startsWith('/auth') || pathname === '/' || pathname.startsWith('/register'))) {
        const role = (session.user as any).role || 'CLIENT';

        if (role === 'CLIENT') {
            return NextResponse.redirect(new URL('/client/dashboard', request.url));
        } else if (role === 'TALENT') {
            return NextResponse.redirect(new URL('/talent/dashboard', request.url));
        } else if (role === 'ADMIN') {
            return NextResponse.redirect(new URL('/admin/dashboard', request.url));
        }
    }

    // 2. Redirect Rules untuk User yang BELUM Login
    // Jika user belum login dan mencoba akses halaman protected (dashboard),
    // tendang ke halaman login.
    if (!isLoggedIn) {
        // Proteksi route dashboard
        if (pathname.startsWith('/client') || pathname.startsWith('/talent') || pathname.startsWith('/admin')) {
            return NextResponse.redirect(new URL('/auth/client', request.url));
        }
    }

    return NextResponse.next();
}

// Konfigurasi path mana saja yang akan dicek oleh middleware
export const config = {
    matcher: [
        /*
         * Match all request paths except for the ones starting with:
         * - api (API routes)
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico (favicon file)
         * - public files (images, svg, etc)
         */
        '/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:jpg|jpeg|gif|png|svg|ico|webp|js|css|woff|woff2|ttf|eot)).*)',
    ],
};
