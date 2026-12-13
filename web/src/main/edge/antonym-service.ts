import configuration from "@dictionary/application/configuration";
import {
  BucketStreamCache,
  CachedThesaurusService,
  IterableCache,
  OpenAiThesaurusService,
  StreamCachedThesaurusService,
  type ThesaurusService,
  ThesaurusWordStreamCache,
} from "@dictionary/application/infrastructure";
import {
  CloudflareBindingKvCache,
  CloudflareR2Bucket,
} from "@dictionary/application/infrastructure/edge";
import { openAiChatCompleter } from "./open-ai-chat-completer.js";

export const antonymService: ThesaurusService = new CachedThesaurusService(
  new StreamCachedThesaurusService(
    new OpenAiThesaurusService(
      openAiChatCompleter,
      configuration.thesaurus.limit,
      true,
    ),
    new ThesaurusWordStreamCache(
      new BucketStreamCache(new CloudflareR2Bucket(["antonyms", "v1"])),
    ),
  ),
  new IterableCache(new CloudflareBindingKvCache(["antonyms", "v1"])),
);
