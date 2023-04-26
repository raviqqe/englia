import { NextResponse, type NextRequest } from "next/server";

// spell-checker: disable-next-line
const botPatterns = [/SemrushBot/i];

export const middleware = (request: NextRequest): NextResponse => {
  const headers = new Headers(request.headers);

  if (
    botPatterns.some((pattern) => pattern.test(headers.get("user-agent") ?? ""))
  ) {
    return new NextResponse(null, { status: 403 });
  } else if (headers.get("rsc") === "1") {
    return NextResponse.next({ headers: {} });
  }

  return NextResponse.next();
};

export const config = {
  matcher: "/:path*",
};
