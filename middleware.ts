import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { safeReturnPath } from "@/lib/safe-path";
import { isMarketingPath } from "@/lib/i18n/config";

const BASIC_AUTH_USERNAME = "username";
const BASIC_AUTH_PASSWORD = "p4ssw0rd";
const BASIC_AUTH_REALM = "Protected Area";

// Routes that don't require authentication
const publicRoutes = [
  "/login",
  "/customer/sign",
  "/bot-test/user-agent",
  "/turnstile-test",
  "/network-test",
  "/basic-auth",
];

/** Crawl / QA sandbox + robots (must not redirect to login). */
function isPublicCrawlPath(pathname: string) {
  return pathname === "/robots.txt" || pathname.startsWith("/bot-test");
}

// The public, localized marketing site (/en, /sv, /pl and their sub-pages).
function isPublicMarketingPath(pathname: string) {
  return isMarketingPath(pathname);
}

// Routes that authenticated users should be redirected away from
const authRoutes = ["/login"];

function isBasicAuthPath(pathname: string) {
  return pathname === "/basic-auth" || pathname.startsWith("/basic-auth/");
}

function validateBasicAuth(request: NextRequest) {
  const authHeader = request.headers.get("authorization");
  if (!authHeader?.startsWith("Basic ")) {
    return false;
  }

  const credentials = atob(authHeader.slice(6));
  const separatorIndex = credentials.indexOf(":");
  if (separatorIndex === -1) {
    return false;
  }

  const username = credentials.slice(0, separatorIndex);
  const password = credentials.slice(separatorIndex + 1);

  return (
    username === BASIC_AUTH_USERNAME && password === BASIC_AUTH_PASSWORD
  );
}

function basicAuthChallenge() {
  return new NextResponse("Authentication required", {
    status: 401,
    headers: {
      "WWW-Authenticate": `Basic realm="${BASIC_AUTH_REALM}"`,
    },
  });
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (isBasicAuthPath(pathname) && !validateBasicAuth(request)) {
    return basicAuthChallenge();
  }

  // Check for auth cookie
  const authCookie = request.cookies.get("auth-token");
  const isAuthenticated = !!authCookie?.value;

  // Check if current path is public
  const isPublicRoute =
    publicRoutes.includes(pathname) ||
    isPublicCrawlPath(pathname) ||
    isPublicMarketingPath(pathname);

  // Check if current path is an auth page (login)
  const isAuthRoute = authRoutes.includes(pathname);

  // If not authenticated and trying to access protected route, redirect to login
  if (!isAuthenticated && !isPublicRoute) {
    const loginUrl = new URL("/login", request.url);
    // Preserve the original URL, query included (e.g. ?demoBugs=… demo links),
    // to redirect back after login
    loginUrl.searchParams.set("from", pathname + request.nextUrl.search);
    return NextResponse.redirect(loginUrl);
  }

  // Signed-in visitors don't need the login page: send them where the login
  // link was going (e.g. a demo link with ?resetDemo/?demoBugs), or home.
  if (isAuthenticated && isAuthRoute) {
    const target = safeReturnPath(request.nextUrl.searchParams.get("from"), request.nextUrl.origin);
    return NextResponse.redirect(new URL(target, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|logos|placeholder).*)",
  ],
};
