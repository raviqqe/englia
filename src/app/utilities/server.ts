import { GotTextHttpClient } from "@/infrastructure";
import { PopularWordFetcher } from "@/infrastructure/popular-word-fetcher";

export const generateWordStaticParams = async (): Promise<{ word: string }[]> =>
  (await new PopularWordFetcher(new GotTextHttpClient()).fetch()).map(
    (word) => ({ word })
  );
