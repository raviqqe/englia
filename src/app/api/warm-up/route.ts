import { headers } from "next/headers.js";

export const GET = (): Response => {
  // Mark this endpoint as dynamic.
  headers();

  return new Response(null, { status: 204 });
};
