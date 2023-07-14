import { headers } from "next/headers.js";
import configuration from "@/configuration.json";
import { textHttpClient } from "@/main/edge.js";
import { sleep } from "@raviqqe/hidash/promise";
import { range } from "lodash-unified";

const SECONDS_PER_MINUTE = 60;

export const GET = async (): Promise<Response> => {
  // Mark this endpoint as dynamic.
  headers();

  for (const _ of range(SECONDS_PER_MINUTE)) {
    await textHttpClient.get(
      new URL(`https://${configuration.domain}/api/warm-up/child`).toString()
    );

    await sleep(1000);
  }

  return new Response(null, { status: 204 });
};
