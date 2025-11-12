import authClient from '@/lib/auth/client';
import { catchErrors } from '@kkapoor/utils';
import { NextRequest, NextResponse } from 'next/server';

const PRIVATE_ROUTES = ['/protected'] as const;
const PUBLIC_ROUTES = ['/login', '/register'] as const;

function isRoute(pathname: string, routes: readonly string[]): boolean {
  return routes.some((route) => pathname.startsWith(route));
}

function createRedirect(request: NextRequest, pathname: string): NextResponse {
  const url = request.nextUrl.clone();
  url.pathname = pathname;
  return NextResponse.redirect(url);
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const sessionToken = request.cookies.get(
    authClient.tokenOptions.action.cookieOptions.name
  )?.value;

  const [error] = await catchErrors(
    authClient.verifyToken('action', sessionToken)
  );
  const isAuthenticated = !error && !!sessionToken;
  const isPrivateRoute = isRoute(pathname, PRIVATE_ROUTES);
  const isPublicRoute = isRoute(pathname, PUBLIC_ROUTES);

  // Redirect to login if accessing protected route without session
  if (isPrivateRoute && !isAuthenticated) {
    return createRedirect(request, '/login');
  }

  // Redirect to protected if authenticated and on public routes or home
  if (isAuthenticated && isPublicRoute) {
    return createRedirect(request, '/protected');
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|.*\\.png$).*)'],
};
