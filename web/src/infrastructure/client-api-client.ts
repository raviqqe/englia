import type { ExampleOptions } from "@dictionary/application";
import type * as infrastructure from "@dictionary/application/infrastructure";
import type { SimpleWordDefinition, ThesaurusWord } from "@dictionary/domain";
import { Client } from "onerpc/client";
import type * as antonymApi from "~/app/routes/api.antonyms/route.js";
import type * as simpleDefinitionApi from "~/app/routes/api.definitions.simple.v3/route.js";
import type * as descriptionApi from "~/app/routes/api.descriptions/route.js";
import type * as exampleApi from "~/app/routes/api.examples/route.js";
import type * as partOfSpeechApi from "~/app/routes/api.parts-of-speech.v2/route.js";
import type * as suggestionApi from "~/app/routes/api.suggestions/route.js";
import type * as synonymApi from "~/app/routes/api.synonyms/route.js";
import type * as variantApi from "~/app/routes/api.variants/route.js";

export class ClientApiClient implements infrastructure.ClientApiClient {
  readonly #client: Client;

  constructor(accessToken: string, baseUrl?: string) {
    this.#client = new Client({
      baseUrl,
      headers: { authorization: `Bearer ${accessToken}` },
    });
  }

  async findSimpleWordDefinition(
    word: string,
  ): Promise<SimpleWordDefinition | null> {
    return this.#client.query<simpleDefinitionApi.Get>(
      "/api/definitions/simple/v3",
      word,
    );
  }

  async suggestWords(word: string): Promise<string[]> {
    return this.#client.query<suggestionApi.Get>("/api/suggestions", word);
  }

  async listPartsOfSpeech(word: string): Promise<string[] | null> {
    return this.#client.query<partOfSpeechApi.Get>(
      "/api/parts-of-speech/v2",
      word,
    );
  }

  async listDescriptions(
    word: string,
    options: { partOfSpeech?: string } = {},
  ): Promise<string[]> {
    return this.#client.query<descriptionApi.Get>("/api/descriptions", {
      ...options,
      word,
    });
  }

  async listWordVariants(word: string): Promise<string[]> {
    return this.#client.query<variantApi.Get>("/api/variants", word);
  }

  async *listSynonyms(word: string): AsyncIterable<ThesaurusWord> {
    yield* this.#client.queryStream<synonymApi.Get>("/api/synonyms", word);
  }

  async *listAntonyms(word: string): AsyncIterable<ThesaurusWord> {
    yield* this.#client.queryStream<antonymApi.Get>("/api/antonyms", word);
  }

  async *listExamples(
    word: string,
    options: ExampleOptions,
  ): AsyncIterable<string> {
    yield* this.#client.queryStream<exampleApi.Get>("/api/examples", {
      word,
      ...options,
    });
  }
}
