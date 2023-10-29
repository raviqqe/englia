import { OpenAI } from "openai";
import { canonicalFormFinder } from "./edge/canonical-form-finder.js";
import { wordExistenceChecker } from "./edge/word-existence-checker.js";
import { wordVariantLister } from "./edge/word-variant-lister.js";
import { ExampleLister } from "@/application/example-lister.js";
import { ThesaurusWordLister } from "@/application/thesaurus-word-lister.js";
import configuration from "@/configuration.json";
import { CachedExampleGenerationService } from "@/infrastructure/cached-example-generation-service.js";
import { CachedThesaurusService } from "@/infrastructure/cached-thesaurus-service.js";
import { ExampleCache } from "@/infrastructure/example-cache.js";
import {
  OpenAiChatCompleter,
  OpenAiExampleGenerationService,
  OpenAiThesaurusService,
} from "@/infrastructure/open-ai.js";
import { ServerApiClient } from "@/infrastructure/server-api-client.js";
import { ThesaurusWordCache } from "@/infrastructure/thesaurus-word-cache.js";
import { VercelBlobStreamCache } from "@/infrastructure/vercel/vercel-blob-stream-cache.js";
import { VercelBlob } from "@/infrastructure/vercel/vercel-blob.js";
import {
  type ExampleGenerationService,
  type ThesaurusService,
} from "@/infrastructure.js";

// Infrastructure

// Application

export const exampleLister = new ExampleLister(
  exampleGenerationService,
  wordVariantLister,
  canonicalFormFinder,
);

export const synonymLister = new ThesaurusWordLister(
  synonymService,
  wordExistenceChecker,
  canonicalFormFinder,
);

export const antonymLister = new ThesaurusWordLister(
  antonymService,
  wordExistenceChecker,
  canonicalFormFinder,
);
