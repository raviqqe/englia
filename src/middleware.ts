import { headers } from "next/headers.js";
import { NextResponse } from "next/server.js";

// spell-checker: disable-next-line
const botPatterns = [/Bytespider/i, /MJ12bot/i, /SemrushBot/i];

export const middleware = (): NextResponse => {
  if (
    botPatterns.some((pattern) =>
      pattern.test(headers().get("user-agent") ?? ""),
    )
  ) {
    return new NextResponse(null, { status: 403 });
  }

  return NextResponse.next();
};

export const config = {
  matcher: "/:path*",
};
