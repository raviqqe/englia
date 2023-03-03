import { z } from "zod";
import configuration from "@/configuration.json";
import { CacheInitializer } from "@/infrastructure/cache-initializer";
import { CommandRunner } from "@/infrastructure/command-runner";
import { ConsoleLogger } from "@/infrastructure/console-logger";
import { GotTextHttpClient } from "@/infrastructure/index";
import { PopularWordFetcher } from "@/infrastructure/popular-word-fetcher";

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
