import configuration from "@/configuration.json";
import { GotTextHttpClient } from "@/infrastructure";
import { CacheInitializer } from "@/infrastructure/cache-initializer";
import { CommandRunner } from "@/infrastructure/command-runner";
import { PopularWordFetcher } from "@/infrastructure/popular-word-fetcher";

new CommandRunner().run(async () => {
  const httpClient = new GotTextHttpClient();

  await new CacheInitializer(
    new PopularWordFetcher(httpClient),
    httpClient,
    configuration.domain
  ).initialize();
});
