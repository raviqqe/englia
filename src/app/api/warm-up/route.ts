import { cacheInitializer } from "@/main/edge/cache-initializer.js";

const total = 70000;
const limit = 30;
const interval = 60_000; // in milliseconds

export const runtime = "experimental-edge";

// Mark this endpoint as dynamic.
export const revalidate = 0;

export const GET = async (): Promise<Response> => {
  await cacheInitializer.initialize({
    limit,
    offset: ((Date.now() / interval) % (total / limit)) * limit,
  });

  return new Response(null, { status: 204 });
};
