import { readFile } from "fs/promises";
import { type NextApiRequest, type NextApiResponse } from "next";
import configuration from "@/configuration.json";
import { popularWordFetcher } from "@/main/server";

const limit = 100;

export default async (
  _: NextApiRequest,
  response: NextApiResponse
): Promise<void> => {
  const words = await popularWordFetcher.fetch();

  response.json({
    host: configuration.domain,
    key: (await readFile(configuration.bing.indexNowKeyFile, "utf-8")).trim(),
    keyLocation: `https://${configuration.domain}/${configuration.bing.indexNowKeyFile}`,
    urlList: words
      .slice(
        (Math.floor(Date.now() / (24 * 60 * 60 * 1000)) %
          Math.floor(words.length / limit)) *
          limit
      )
      .slice(0, limit)
      .map((word) => `https://${configuration.domain}/definition/${word}`),
  });
};
