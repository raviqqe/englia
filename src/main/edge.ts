import { OpenAI } from "openai";
import { CanonicalFormFinder } from "@/application/canonical-form-finder.js";
import { ExampleLister } from "@/application/example-lister.js";
import { PartOfSpeechLister } from "@/application/part-of-speech-lister.js";
import { SimpleWordDefinitionFinder } from "@/application/simple-word-definition-finder.js";
import { ThesaurusWordLister } from "@/application/thesaurus-word-lister.js";
import { WordDefinitionFinder } from "@/application/word-definition-finder.js";
import { WordDescriptionLister } from "@/application/word-description-lister.js";
import { WordExistenceChecker } from "@/application/word-existence-checker.js";
import { WordVariantLister } from "@/application/word-variant-lister.js";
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
import { WebDictionaryService } from "@/infrastructure/web-dictionary-service.js";
import {
  type DictionaryService,
  type ExampleGenerationService,
  type ThesaurusService,
} from "@/infrastructure.js";

// Infrastructure

export const serverApiClient = new ServerApiClient();

const dictionaryService: DictionaryService = new WebDictionaryService(
  serverApiClient,
);

const openAiChatCompleter = new OpenAiChatCompleter(
  new OpenAI({ apiKey: process.env.OPENAI_API_KEY ?? "" }),
  configuration.ai.temperature,
);

const exampleGenerationService: ExampleGenerationService =
  new CachedExampleGenerationService(
    new OpenAiExampleGenerationService(
      openAiChatCompleter,
      configuration.ai.example.temperature,
    ),
    new ExampleCache(new VercelBlobStreamCache(new VercelBlob("examples"))),
  );

const synonymService: ThesaurusService = new CachedThesaurusService(
  new OpenAiThesaurusService(
    openAiChatCompleter,
    configuration.thesaurus.limit,
    false,
  ),
  new ThesaurusWordCache(
    new VercelBlobStreamCache(new VercelBlob("synonyms/v2")),
  ),
);

const antonymService: ThesaurusService = new CachedThesaurusService(
  new OpenAiThesaurusService(
    openAiChatCompleter,
    configuration.thesaurus.limit,
    true,
  ),
  new ThesaurusWordCache(
    new VercelBlobStreamCache(new VercelBlob("antonyms/v2")),
  ),
);

// Application

export const wordDefinitionFinder = new WordDefinitionFinder(dictionaryService);

export const simpleWordDefinitionFinder = new SimpleWordDefinitionFinder(
  dictionaryService,
);

export const partOfSpeechLister = new PartOfSpeechLister(dictionaryService);

export const wordDescriptionLister = new WordDescriptionLister(
  dictionaryService,
);

export const wordVariantLister = new WordVariantLister(dictionaryService);

export const wordExistenceChecker = new WordExistenceChecker(dictionaryService);

export const canonicalFormFinder = new CanonicalFormFinder(dictionaryService);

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
