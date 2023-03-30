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
  const count = Math.floor(words.length / limit);
  const offset =
    (Math.floor(Date.now() / (24 * 60 * 60 * 1000)) % count) * limit;

  response.json({
    host: configuration.domain,
    key: (await readFile(configuration.bing.indexNowKeyFile, "utf-8")).trim(),
    keyLocation: `https://${configuration.domain}/${configuration.bing.indexNowKeyFile}`,
    urlList: words
      .slice(offset, offset + limit)
      .map((word) => `https://${configuration.domain}/definition/${word}`),
  });
};
