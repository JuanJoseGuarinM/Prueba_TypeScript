import { NextRequest, NextResponse } from 'next/server';
import { validateAccessToken, validateRefreshToken } from './lib/jwt';

export async function middleware(req: NextRequest) {
    const { pathname } = req.nextUrl;
    const method = req.method;

    const isApiRoute = pathname.startsWith('/api/');

    let token = req.headers.get('authorization')?.split(' ')[1] || null;
    let user = null;

    if (token) {
        user = await validateAccessToken(token);
    } else {
        token = req.cookies.get('refreshToken')?.value || null;
        if (token) {
            user = await validateRefreshToken(token);
        }
    }

    const isProtectedRoute = 
        pathname.startsWith('/user') || 
        pathname.startsWith('/admin') || 
        pathname.startsWith('/api/agents') || 
        pathname.startsWith('/api/admin');

    if (isProtectedRoute && !user) {
        if (isApiRoute) {
            return NextResponse.json({ message: 'No autorizado o sesión expirada' }, { status: 401 });
        } else {
            return NextResponse.redirect(new URL('/login', req.url));
        }
    }

    if (user) {
        // Redirigir la raiz o login si ya esta autenticado
        if (pathname === '/' || pathname.startsWith('/login')) {
            if (user.role === 'ADMIN') {
                return NextResponse.redirect(new URL('/admin', req.url));
            } else {
                return NextResponse.redirect(new URL('/user', req.url));
            }
        }

        // Redirigir la raiz del dashboard a su rol o verificar rol de /admin
        if (pathname.startsWith('/admin') || (pathname.startsWith('/api/agents') && ['POST', 'PUT', 'DELETE'].includes(method))) {
            if (user.role !== 'ADMIN') {
                if (isApiRoute) {
                    return NextResponse.json({ message: 'Acceso restringido a administradores' }, { status: 403 });
                } else {
                    return NextResponse.redirect(new URL('/user', req.url));
                }
            }
        }
    }

    const requestHeaders = new Headers(req.headers);
    if (user) {
        requestHeaders.set('x-user-id', user.id.toString());
        requestHeaders.set('x-user-role', user.role);
    }

    return NextResponse.next({
        request: { headers: requestHeaders },
    });
}

export const config = {
    matcher: ['/', '/login/:path*', '/api/agents/:path*', '/api/admin/:path*', '/user/:path*', '/admin/:path*'],
};