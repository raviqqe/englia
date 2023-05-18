import { z } from "zod";
import configuration from "@/configuration.json.js";
import { GotTextHttpClient } from "@/infrastructure.js";
import { CacheInitializer } from "@/infrastructure/cache-initializer.js";
import { ConsoleLogger } from "@/infrastructure/console-logger.js";
import { FrequentWordFetcher } from "@/infrastructure/frequent-word-fetcher.js";

const [, , offset = "0"] = process.argv;
const httpClient = new GotTextHttpClient();

await new CacheInitializer(
  new FrequentWordFetcher(httpClient),
  httpClient,
  new ConsoleLogger(),
  configuration.domain,
  10
).initialize(z.number().parse(JSON.parse(offset)));
