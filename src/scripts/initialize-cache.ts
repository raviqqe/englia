import configuration from "@/configuration.json";
import { GotTextHttpClient } from "@/infrastructure";
import { CacheInitializer } from "@/infrastructure/cache-initializer";
import { CommandRunner } from "@/infrastructure/command-runner";
import { ConsoleLogger } from "@/infrastructure/console-logger";
import { PopularWordFetcher } from "@/infrastructure/popular-word-fetcher";
import { z } from "zod";

new CommandRunner().run(async () => {
  const httpClient = new GotTextHttpClient();

  await new CacheInitializer(
    new PopularWordFetcher(httpClient),
    httpClient,
    new ConsoleLogger(),
    configuration.domain,
    10
  ).initialize(z.number().parse(JSON.parse(process.argv[2] ?? "")));
});
