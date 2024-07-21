import configuration from "@dictionary/application/configuration";
import { headers } from "next/headers.js";
import words from "~/../data/words.json";
import { httpClient } from "~/main/edge/http-client.js";

const limit = 10000;
const domains = ["www.bing.com", "yandex.com"];

const post = async (): Promise<Response> => {
  // Mark this endpoint as dynamic.
  headers();

  const start =
    (Math.floor(Date.now() / (24 * 60 * 60 * 1000)) %
      Math.floor(words.length / limit)) *
    limit;

  const body = JSON.stringify({
    host: configuration.domain.main,
    key: configuration.bing.indexNowKey,
    keyLocation: `https://${configuration.domain.main}/${configuration.bing.indexNowKey}.txt`,
    urlList: words
      .slice(start, start + limit)
      .map(
        (word) =>
          `https://${configuration.domain.main}/definition/${encodeURIComponent(
            word,
          )}`,
      ),
  });

  await Promise.all(
    domains.map((domain) =>
      httpClient.fetch(`https://${domain}/indexnow`, {
        body,
        headers: { contentType: "application/json" },
        method: "post",
      }),
    ),
  );

  return new Response(null, { status: 204 });
};

export const action = (): Promise<Response> => post();
