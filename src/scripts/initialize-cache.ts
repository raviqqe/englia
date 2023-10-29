import { number, parse } from "valibot";
import configuration from "@/configuration.json";
import { CacheInitializer } from "@/infrastructure/cache-initializer.js";
import { ConsoleLogger } from "@/infrastructure/console-logger.js";
import { FrequentWordLister } from "@/infrastructure/frequent-word-lister.js";
import { KyTextHttpClient } from "@/infrastructure/http/ky-text-http-client.js";

const [, , offset = "0"] = process.argv;
const httpClient = new KyTextHttpClient();

await new CacheInitializer(
  new FrequentWordLister(httpClient),
  httpClient,
  new ConsoleLogger(),
  configuration.domain,
  100,
).initialize(parse(number(), JSON.parse(offset)));
