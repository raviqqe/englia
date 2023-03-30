import { got } from "got";
import { type NextApiRequest, type NextApiResponse } from "next";
import configuration from "@/configuration.json";
import { popularWordFetcher } from "@/main/server";

const limit = 100;
const bingIndexNowUrl = "https://www.bing.com/indexnow";

export default async (
  _: NextApiRequest,
  response: NextApiResponse
): Promise<void> => {
  const words = await popularWordFetcher.fetch();

  await got.post(bingIndexNowUrl, {
    json: {
      host: configuration.domain,
      key: configuration.bing.indexNow.key,
      keyLocation: `https://${configuration.domain}/${configuration.bing.indexNow.keyFile}`,
      urlList: words
        .slice(
          (Math.floor(Date.now() / (24 * 60 * 60 * 1000)) %
            Math.floor(words.length / limit)) *
            limit
        )
        .slice(0, limit)
        .map((word) => `https://${configuration.domain}/definition/${word}`),
    },
  });

  response.status(204).end();
};
