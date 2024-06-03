import { cacheInitializer } from "@/main/edge/cache-initializer.js";

const total = 70000;
const step = 10;
const interval = 60_000; // in milliseconds

// Mark this endpoint as dynamic.
export const revalidate = 0;

export const runtime = "nodejs";

export const GET = async (): Promise<Response> => {
  await cacheInitializer.initialize({
    limit: step,
    offset: ((Date.now() / interval) % (total / step)) * step,
  });

  return new Response(null, { status: 204 });
};
