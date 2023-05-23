import { got } from "got";
import { headers } from "next/headers";
import configuration from "@/configuration.json";

const limit = 10000;
const domains = ["www.bing.com", "yandex.com"];

export const runtime = "edge";

export const GET = async (): Promise<Response> => {
  // Mark this endpoint as dynamic.
  headers();

  // TODO Make this a static import.
  const { frequentWordFetcher } = await import("@/main/server");

  const words = await frequentWordFetcher.fetch();

  const start =
    (Math.floor(Date.now() / (24 * 60 * 60 * 1000)) %
      Math.floor(words.length / limit)) *
    limit;

  const options = {
    json: {
      host: configuration.domain,
      key: configuration.bing.indexNowKey,
      keyLocation: `https://${configuration.domain}/${configuration.bing.indexNowKey}.txt`,
      urlList: words
        .slice(start, start + limit)
        .map(
          (word) =>
            `https://${configuration.domain}/definition/${encodeURIComponent(
              word
            )}`
        ),
    },
  };

  await Promise.all(
    domains.map((domain) => got.post(`https://${domain}/indexnow`, options))
  );

  return new Response(null, { status: 204 });
};
