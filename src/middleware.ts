import { NextResponse, userAgent } from 'next/server';
import type { NextRequest } from 'next/server';
// Auth-required and restricted routes
const authRoutes = [
  '/account',
  '/account-edit',
  '/address-book',
  '/order-history',
  '/transactions',
  '/wishlist',
];

function shouldRunMiddleware(pathname: string): boolean {
  const excludedPaths = ['/images', '/_next'];
  return !excludedPaths.some((path) => pathname.startsWith(path));
}

// Routes not allowed for logged-in users (currently empty)
const removeRoutes: string[] = [];

const getRemoteIp = (request: NextRequest): string => {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    const ip = forwardedFor.split(",")[0].trim();
    return ip || "unknown";
  }

  const realIp = request.headers.get("x-real-ip");
  if (realIp) {
    return realIp;
  }

  return "unknown";
};

// Middleware function
export function middleware(request: NextRequest) {
  const { nextUrl, cookies } = request;
  const pathname = nextUrl.pathname;
  const response = NextResponse.next();
  if (shouldRunMiddleware(pathname)) {
    if (pathname.includes('&class=')) {
      const url = request.nextUrl.clone();
      url.pathname = '/410';
      return NextResponse.rewrite(url, { status: 410 });
    }
    // Enforce to lowercase URLs
    if (pathname !== pathname.toLowerCase()) {
      const lowerUrl = nextUrl.clone();
      lowerUrl.pathname = pathname.toLowerCase();
      return NextResponse.redirect(lowerUrl);
    }

    const { device } = userAgent(request);
    const viewport = device.type === undefined ? "desktop" : "mobile";

    // Set a cookie with device info
    const cookieData = {
      name: "device",
      value: viewport,
    };

    // Append custom headers & cookies
    response.cookies.set(cookieData);
    response.headers.set("device", viewport);

    // Get IP address
    const remoteIp = getRemoteIp(request);
    const remoteIpData = {
      name: "remoteIp",
      value: remoteIp,
    };
    response.cookies.set(remoteIpData);
    response.headers.set("x-remote-ip", remoteIp);

    const isAuthenticated = cookies.get('isUserAuthenticated')?.value === 'true';
    const hasToken = Boolean(cookies.get('woodenstreetUserAuthToken')?.value);

    const isAuthPath = authRoutes.some((route) => pathname.includes(route));
    const isNonAuthPath = removeRoutes.some((route) => pathname.includes(route));

    if (isAuthPath && !(isAuthenticated && hasToken)) {
      const loginUrl = new URL('/login', request.url);
      const redirectResponse = NextResponse.redirect(loginUrl);
      redirectResponse.headers.set('Cache-Control', 'no-store, max-age=0');
      return redirectResponse;
    }

    if (isNonAuthPath && isAuthenticated && hasToken) {
      const homeUrl = new URL('/', request.url);
      const redirectResponse = NextResponse.redirect(homeUrl);
      redirectResponse.headers.set('Cache-Control', 'no-store, max-age=0');
      return redirectResponse;
    }
    return response;
  }
  return NextResponse.next();
}

// Matcher configuration
export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|images|design).*)',
    '/:path*',
  ],
};