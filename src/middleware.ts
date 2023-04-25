import { NextResponse, type NextRequest } from "next/server";

export const middleware = async (
  request: NextRequest
): Promise<NextResponse> => {
  if (new Headers(request.headers)) {
    throw new Error();
  }

  return NextResponse.next();
};

export const config = {
  matcher: "/:path*",
};
