import configuration from "@dictionary/application/configuration";
import {
  AwsS3Bucket,
  AwsS3StreamCache,
  CachedThesaurusService,
  CloudflareKvCache,
  IterableCache,
  OpenAiThesaurusService,
  StreamCachedThesaurusService,
  type ThesaurusService,
  ThesaurusWordStreamCache,
} from "@dictionary/application/infrastructure";
import * as environment from "~/environment/edge.js";
import { openAiChatCompleter } from "./open-ai-chat-completer.js";

export const synonymService: ThesaurusService = new CachedThesaurusService(
  new StreamCachedThesaurusService(
    new OpenAiThesaurusService(
      openAiChatCompleter,
      configuration.thesaurus.limit,
      false,
    ),
    new ThesaurusWordStreamCache(
      new AwsS3StreamCache(
        new AwsS3Bucket({
          ...environment.cloudflare.r2,
          namespace: ["synonyms", "v1"],
        }),
      ),
    ),
  ),
  new IterableCache(
    new CloudflareKvCache(
      environment.cloudflare.accountId,
      environment.cloudflare.apiToken,
      environment.cloudflare.kv.namespaceId,
      ["synonyms", "v1"],
    ),
  ),
);
