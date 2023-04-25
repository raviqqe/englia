import { NextResponse, type NextRequest } from "next/server";

const botPatterns = [/SemrushBot/i];

export const middleware = async (
  request: NextRequest
): Promise<NextResponse> => {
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
