import { openAiChatCompleter } from "./open-ai-chat-completer.js";
import configuration from "@/configuration.json";
import * as environment from "@/environment.js";
import { AwsS3StreamCache } from "@/infrastructure/aws/aws-s3-stream-cache.js";
import { CachedThesaurusService } from "@/infrastructure/cached-thesaurus-service.js";
import { OpenAiThesaurusService } from "@/infrastructure/open-ai/open-ai-thesaurus-service.js";
import { ThesaurusWordCache } from "@/infrastructure/thesaurus-word-cache.js";
import { type ThesaurusService } from "@/infrastructure.js";
import { AwsS3Bucket } from "@/infrastructure/aws/aws-s3-bucket.js";

export const synonymService: ThesaurusService = new CachedThesaurusService(
  new OpenAiThesaurusService(
    openAiChatCompleter,
    configuration.thesaurus.limit,
    false,
  ),
  new ThesaurusWordCache(
    new AwsS3StreamCache(
      new AwsS3Bucket({
        ...environment.cloudflare.r2,
        namespace: ["synonyms", "v1"],
      }),
    ),
  ),
);
