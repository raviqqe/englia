import { textHttpClient } from "./text-http-client";
import { FrequentWordFetcher } from "@/infrastructure/frequent-word-fetcher";

export const frequentWordFetcher = new FrequentWordFetcher(textHttpClient);
