import { NextResponse } from 'next/server';
import { decrypt } from '@/lib/auth';

export async function middleware(request) {
    const session = request.cookies.get('session')?.value;
    const decryptedSession = session ? await decrypt(session) : null;

    const { pathname } = request.nextUrl;

    // Protect Admin Routes
    if (pathname.startsWith('/admin')) {
        if (!decryptedSession || decryptedSession.role !== 'admin') {
            return NextResponse.redirect(new URL('/login', request.url));
        }
    }

    // Protect Cart/Orders if needed (optional, maybe public cart, private checkout)
    if (pathname.startsWith('/checkout') || pathname.startsWith('/orders')) {
        if (!decryptedSession) {
            return NextResponse.redirect(new URL('/login', request.url));
        }
    }

    // Redirect logged-in users away from login/signup
    if (pathname.startsWith('/login') || pathname.startsWith('/signup')) {
        if (decryptedSession) {
            return NextResponse.redirect(new URL('/', request.url));
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/admin/:path*', '/checkout', '/orders', '/login', '/signup'],
};
