import { cacheInitializer } from "@/main/edge/cache-initializer.js";
import { headers } from "next/headers.js";

const total = 70000;
const limit = 10;

export const GET = async (): Promise<Response> => {
  // Mark this endpoint as dynamic.
  headers();

  await cacheInitializer.initialize({
    offset: Date.now() / ((total / limit) * 60_000),
    limit,
  });

  return new Response(null, { status: 204 });
};
