import { NextResponse, type NextRequest } from "next/server.js";

// spell-checker: disable-next-line
const botPatterns = [/MJ12bot/i, /SemrushBot/i];

export const middleware = (request: NextRequest): NextResponse => {
  const headers = new Headers(request.headers);

  if (
    botPatterns.some((pattern) => pattern.test(headers.get("user-agent") ?? ""))
  ) {
    return new NextResponse(null, { status: 403 });
  }

  return NextResponse.next();
};

export const config = {
  matcher: "/:path*",
};
