import { NextResponse, type NextRequest } from 'next/server';

// Single-page subdomains. Each one renders one route of this app at its root;
// a direct visit to that route on the subdomain goes back to the root, and every
// other page path goes to the main site so the rest of uponai.com is not
// duplicated under the subdomain. Next's assets, API routes and root-level files
// (icons, images) are excluded by the matcher and served as usual.
//   bench.uponai.com -> /benchmarks
//   ucaas.uponai.com -> /ucaas (white-label partner page)
const SUBDOMAIN_PAGES: Record<string, string> = {
  bench: '/benchmarks',
  ucaas: '/ucaas',
};

export function middleware(request: NextRequest) {
  const host = (request.headers.get('x-forwarded-host') ?? request.headers.get('host') ?? '').toLowerCase();
  const page = SUBDOMAIN_PAGES[host.split('.')[0]];
  if (!page) return NextResponse.next();

  const { pathname, search } = request.nextUrl;
  if (pathname === page) return NextResponse.redirect(new URL(`/${search}`, `https://${host}`), 308);
  if (pathname === '/') return NextResponse.rewrite(new URL(`${page}${search}`, request.url));
  return NextResponse.redirect(new URL(`${pathname}${search}`, 'https://uponai.com'), 308);
}

export const config = {
  matcher: ['/((?!_next/|api/|.*\\.[a-zA-Z0-9]+$).*)'],
};
