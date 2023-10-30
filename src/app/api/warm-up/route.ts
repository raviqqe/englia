import { cacheInitializer } from "@/main/edge/cache-initializer.js";

const total = 70000;
const limit = 10;
const interval = 60_000; // in milliseconds

// Mark this endpoint as dynamic.
export const revalidate = 0;

export const GET = async (): Promise<Response> => {
  await cacheInitializer.initialize({
    offset: Date.now() / ((total / limit) * interval),
    limit,
  });

  return new Response(null, { status: 204 });
};
