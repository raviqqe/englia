import { sleep } from "@raviqqe/hidash/promise";
import { range } from "lodash-es";
import { headers } from "next/headers.js";
import configuration from "@/configuration.json";
import { textHttpClient } from "@/main/edge/text-http-client.js";

export const GET = async (): Promise<Response> => {
  // Mark this endpoint as dynamic.
  headers();

  for (const _ of range(
    configuration.warmUp.duration / configuration.warmUp.interval - 1,
  )) {
    await textHttpClient.get(
      new URL(`https://${configuration.domain}/api/warm-up`).toString(),
    );

    await sleep(1000);
  }

  return new Response(null, { status: 204 });
};
