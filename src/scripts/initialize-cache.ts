import { number, parse } from "valibot";
import configuration from "@/configuration.json";
import { CacheInitializer } from "@/infrastructure/cache-initializer.js";
import { ConsoleLogger } from "@/infrastructure/console-logger.js";
import { FrequentWordLister } from "@/infrastructure/frequent-word-lister.js";
import { FetchHttpClient } from "@/infrastructure/http/fetch-http-client.js";
import { DefaultTextHttpClient } from "@/infrastructure/http/default-text-http-client.js";

const [, , offset = "0"] = process.argv;
const httpClient = new FetchHttpClient();

await new CacheInitializer(
  new FrequentWordLister(new DefaultTextHttpClient(httpClient)),
  httpClient,
  new ConsoleLogger(),
  configuration.domain,
  100,
).initialize(parse(number(), JSON.parse(offset)));
