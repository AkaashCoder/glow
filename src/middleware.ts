import { NextResponse, NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
    const session = request.cookies.get('session');
    const { pathname } = request.nextUrl;

    // Protect admin routes
    if (pathname.startsWith('/admin')) {
        if (!session) {
            return NextResponse.redirect(new URL('/login', request.url));
        }
        // In a real app, you'd verify if the user is an admin here
        // using firebase-admin on the server side or a custom claim
    }

    // Protect user profile and checkout
    if (pathname.startsWith('/profile') || pathname.startsWith('/checkout')) {
        if (!session) {
            return NextResponse.redirect(new URL('/login', request.url));
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/admin/:path*', '/profile/:path*', '/checkout/:path*'],
};
