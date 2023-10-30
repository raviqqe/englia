import { parse, string, transform, tuple, union, unknown } from "valibot";
import configuration from "@/configuration.json";
import { CacheInitializer } from "@/infrastructure/cache-initializer.js";
import { ConsoleLogger } from "@/infrastructure/console-logger.js";
import { FrequentWordLister } from "@/infrastructure/frequent-word-lister.js";
import { httpClient } from "@/main/edge/http-client.js";
import { textHttpClient } from "@/main/edge/text-http-client.js";

const [, , offset = 0] = parse(
  union([
    tuple([unknown(), unknown()]),
    tuple([unknown(), unknown(), transform(string(), Number)]),
  ]),
  process.argv,
);

await new CacheInitializer(
  new FrequentWordLister(textHttpClient),
  httpClient,
  new ConsoleLogger(),
  configuration.domain,
  10,
).initialize({ offset });
