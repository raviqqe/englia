import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export const middleware = async (
  request: NextRequest
): Promise<NextResponse> => {
  return NextResponse.redirect(new URL("/about-2", request.url));
};

export const config = {
  matcher: "/:path*",
};
