import { FrequentWordFetcher } from "@/infrastructure/frequent-word-fetcher";
import { textHttpClient } from "./text-http-client";

export const frequentWordFetcher = new FrequentWordFetcher(textHttpClient);
