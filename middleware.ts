import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // This middleware runs on the server and checks routes
  // Client-side authentication is handled in the pages themselves
  return NextResponse.next();
}

export const config = {
  matcher: '/game/:path*',
};
