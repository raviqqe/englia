import { array, object, optional, parse, string } from "valibot";
import { type DictionaryService } from "./dictionary-service.js";
import { HttpError } from "./http/http-error.js";
import { type JsonHttpClient } from "./http/json-http-client.js";
import { type WordDefinition } from "@/domain.js";

// https://github.com/meetDeveloper/freeDictionaryAPI
const responseType = array(
  object({
    meanings: array(
      object({
        definitions: array(
          object({
            definition: string(),
          }),
        ),
        partOfSpeech: string(),
      }),
    ),
    phonetic: optional(string()),
    word: string(),
  }),
);

export class FreeDictionaryApiDictionaryService implements DictionaryService {
  constructor(private readonly client: JsonHttpClient) {}

  public async search(word: string): Promise<WordDefinition | null> {
    let json: unknown;

    try {
      json = await this.client.get(
        `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`,
      );
    } catch (error) {
      if (error instanceof HttpError && error.statusCode === 404) {
        return null;
      }

      throw error;
    }

    return {
      etymologies: parse(responseType, json).map((definition) => ({
        partsOfSpeech: definition.meanings.map((meaning) => ({
          attributes: [],
          definitions: meaning.definitions.map((definition) => ({
            attributes: [],
            description: definition.definition,
            examples: [],
            quotations: [],
            subDefinitions: [],
          })),
          partOfSpeech: meaning.partOfSpeech,
        })),
        pronunciation: definition.phonetic ?? null,
        word: definition.word,
      })),
    };
  }
}
