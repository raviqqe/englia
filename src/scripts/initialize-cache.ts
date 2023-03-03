import { z } from "zod";
import configuration from "@/configuration.json.js";
import { GotTextHttpClient } from "@/infrastructure/index.js";
import { CacheInitializer } from "@/infrastructure/cache-initializer.js";
import { CommandRunner } from "@/infrastructure/command-runner.js";
import { ConsoleLogger } from "@/infrastructure/console-logger.js";
import { PopularWordFetcher } from "@/infrastructure/popular-word-fetcher.js";

const [, , offset = "0"] = process.argv;

new CommandRunner().run(async () => {
  const httpClient = new GotTextHttpClient();

  await new CacheInitializer(
    new PopularWordFetcher(httpClient),
    httpClient,
    new ConsoleLogger(),
    configuration.domain,
    10
  ).initialize(z.number().parse(JSON.parse(offset)));
});
