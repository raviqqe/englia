import { type ExampleOptions } from "@dictionary/application/application";
import type * as infrastructure from "@dictionary/application/infrastructure";
import {
  type ThesaurusWord,
  type SimpleWordDefinition,
} from "@dictionary/domain";
import { query, queryStream } from "onerpc/client";
import type * as antonymApi from "~/app/routes/api.antonyms/route.js";
import type * as simpleDefinitionApi from "~/app/routes/api.definitions.simple.v3/route.js";
import type * as descriptionApi from "~/app/routes/api.descriptions/route.js";
import type * as exampleApi from "~/app/routes/api.examples/route.js";
import type * as partOfSpeechApi from "~/app/routes/api.parts-of-speech.v2/route.js";
import type * as synonymApi from "~/app/routes/api.synonyms/route.js";
import type * as variantApi from "~/app/routes/api.variants/route.js";
import type * as suggestionApi from "~/app/routes/api.suggestions/route.js";

export class ClientApiClient implements infrastructure.ClientApiClient {
  public async findSimpleWordDefinition(
    word: string,
  ): Promise<SimpleWordDefinition | null> {
    return query<simpleDefinitionApi.Get>("/api/definitions/simple/v3", word);
  }

  public async suggestWords(word: string): Promise<string[]> {
    return query<suggestionApi.Get>("/api/suggestions", word);
  }

  public async listPartsOfSpeech(word: string): Promise<string[] | null> {
    return query<partOfSpeechApi.Get>("/api/parts-of-speech/v2", word);
  }

  public async listDescriptions(
    word: string,
    options: { partOfSpeech?: string } = {},
  ): Promise<string[]> {
    return query<descriptionApi.Get>("/api/descriptions", {
      ...options,
      word,
    });
  }

  public async listWordVariants(word: string): Promise<string[]> {
    return query<variantApi.Get>("/api/variants", word);
  }

  public async *listSynonyms(word: string): AsyncIterable<ThesaurusWord> {
    yield* queryStream<synonymApi.Get>("/api/synonyms", word);
  }

  public async *listAntonyms(word: string): AsyncIterable<ThesaurusWord> {
    yield* queryStream<antonymApi.Get>("/api/antonyms", word);
  }

  public async *listExamples(
    word: string,
    options: ExampleOptions,
  ): AsyncIterable<string> {
    yield* queryStream<exampleApi.Get>("/api/examples", {
      word,
      ...options,
    });
  }
}
