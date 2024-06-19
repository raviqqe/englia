import { frequentWordLister } from "./frequent-word-lister.js";
import { httpClient } from "./http-client.js";
import { logger } from "./logger.js";
import configuration from "@/configuration.json";
import { CacheInitializer } from "@dictionary/application/infrastructure";

export const cacheInitializer = new CacheInitializer(
  frequentWordLister,
  httpClient,
  logger,
  configuration.domain,
  configuration.cache.initialization.concurrency,
);
