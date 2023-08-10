import { wiktionaryPageFetcher } from "@/main/server.js";

export const GET = async (request: Request): Promise<Response> => {
  return new Response(await WiktionaryPageFetcher.fetch(word));
};
