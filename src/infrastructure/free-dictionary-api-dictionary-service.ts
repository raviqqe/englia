import { z } from "valibot";
import { type DictionaryService } from "./dictionary-service.js";
import { type JsonHttpClient, HttpError } from "./http.js";
import { type WordDefinition } from "@/domain.js";

// https://github.com/meetDeveloper/freeDictionaryAPI
const responseType = z.array(
  z.object({
    meanings: z.array(
      z.object({
        definitions: z.array(
          z.object({
            definition: z.string(),
          }),
        ),
        partOfSpeech: z.string(),
      }),
    ),
    phonetic: z.optional(z.string()),
    word: z.string(),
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
      etymologies: responseType.parse(json).map((definition) => ({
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
