import ky from "ky-universal";
import { type NextApiRequest, type NextApiResponse } from "next";
import configuration from "@/configuration.json";
import { frequentWordFetcher } from "@/main/server";

const limit = 10000;
const domains = ["www.bing.com", "yandex.com"];

export default async (
  _: NextApiRequest,
  response: NextApiResponse
): Promise<void> => {
  const words = await frequentWordFetcher.fetch();
  const options = {
    json: {
      host: configuration.domain,
      key: configuration.bing.indexNowKey,
      keyLocation: `https://${configuration.domain}/${configuration.bing.indexNowKey}.txt`,
      urlList: words
        .slice(
          (Math.floor(Date.now() / (24 * 60 * 60 * 1000)) %
            Math.floor(words.length / limit)) *
            limit
        )
        .slice(0, limit)
        .map((word) => `https://${configuration.domain}/definition/${word}`),
    },
  };

  await Promise.all(
    domains.map((domain) => ky.post(`https://${domain}/indexnow`, options))
  );

  response.status(204).end();
};
