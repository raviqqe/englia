import { NextResponse, type NextRequest } from "next/server";

const botNames = ["SemrushBot"];

export const middleware = async (
  request: NextRequest
): Promise<NextResponse> => {
  const headers = new Headers(request.headers);
  if (botNames.some((name) => headers.get("user-agent")?.includes(name))) {
    return new NextResponse(null, {
      status: 403,
      headers: { "content-type": "application/json" },
    });
  }

  return NextResponse.next();
};

export const config = {
  matcher: "/:path*",
};
