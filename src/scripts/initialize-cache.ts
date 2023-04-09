import { z } from "zod";
import configuration from "@/configuration.json";
import { GotTextHttpClient } from "@/infrastructure";
import { CacheInitializer } from "@/infrastructure/cache-initializer";
import { ConsoleLogger } from "@/infrastructure/console-logger";
import { FrequentWordFetcher } from "@/infrastructure/frequent-word-fetcher";

const [, , offset = "0"] = process.argv;
const httpClient = new GotTextHttpClient();

await new CacheInitializer(
  new FrequentWordFetcher(httpClient),
  httpClient,
  new ConsoleLogger(),
  configuration.domain,
  10
).initialize(z.number().parse(JSON.parse(offset)));
