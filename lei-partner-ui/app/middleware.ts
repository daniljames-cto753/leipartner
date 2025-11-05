import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const url = new URL(request.url);
  const ref = url.searchParams.get("ref");

  const response = NextResponse.next();

  if (ref) {
    // 30 days
    const maxAge = 30 * 24 * 60 * 60;
    response.cookies.set("referral", ref, {
      maxAge,
      path: "/",
      sameSite: "lax",
    });
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml).*)",
  ],
};


