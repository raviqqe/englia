import * as configuration from "@dictionary/application/configuration";
import { CacheInitializer } from "@dictionary/application/infrastructure";
import { frequentWordLister } from "./frequent-word-lister.js";
import { httpClient } from "./http-client.js";
import { logger } from "./logger.js";

export const cacheInitializer = new CacheInitializer(
  frequentWordLister,
  httpClient,
  logger,
  configuration.domain.main,
  configuration.cache.initialization.concurrency,
);
