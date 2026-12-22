
import { NextRequest, NextResponse } from 'next/server';

const PRODUCTION_HOST = 'www.slingverse.in';
const APEX_HOST = 'slingverse.in';

// Preserve the existing permanent URL migrations.
const LEGACY_REDIRECTS: Record<string, string> = {
  '/company': '/about',
  '/company-faq': '/faq',
  '/services/web-mobile-development':
    '/services/mobile-app-development',
};

export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();

  const hostname = (
    request.headers.get('x-forwarded-host') ||
    request.headers.get('host') ||
    url.hostname
  )
    .split(',')[0]
    .trim()
    .split(':')[0]
    .toLowerCase();

  const protocol = (
    request.headers.get('x-forwarded-proto') ||
    url.protocol.replace(':', '')
  )
    .split(',')[0]
    .trim()
    .toLowerCase();

  // Do not redirect development or preview environments.
  if (
    hostname !== APEX_HOST &&
    hostname !== PRODUCTION_HOST
  ) {
    return NextResponse.next();
  }

  // Normalize trailing slashes.
  // Homepage keeps its trailing slash.
  const normalizedPath =
    url.pathname === '/'
      ? '/'
      : url.pathname.replace(/\/+$/, '');

  // Resolve legacy paths using the normalized pathname.
  const destinationPath =
    LEGACY_REDIRECTS[normalizedPath] || normalizedPath;

  // Redirect directly to the final canonical URL.
  const requiresRedirect =
    hostname !== PRODUCTION_HOST ||
    protocol !== 'https' ||
    destinationPath !== url.pathname;

  if (!requiresRedirect) {
    return NextResponse.next();
  }

  // Direct 301 to HTTPS www URL.
  // Preserve existing query parameters.
  const destination = new URL(
    destinationPath + url.search,
    `https://${PRODUCTION_HOST}`
  );

  return NextResponse.redirect(destination, 301);
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml).*)',
  ],
};
