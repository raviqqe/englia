import configuration from "@/configuration.json";
import { CacheInitializer } from "@/infrastructure/cache-initializer";
import { CommandRunner } from "@/infrastructure/command-runner";
import { GotTextHttpClient } from "@/infrastructure/got-text-http-client";
import { PopularWordFetcher } from "@/infrastructure/popular-word-fetcher";

new CommandRunner().run(async () => {
  const httpClient = new GotTextHttpClient();

  await new CacheInitializer(
    new PopularWordFetcher(httpClient),
    httpClient,
    configuration.domain
  ).initialize();
});
