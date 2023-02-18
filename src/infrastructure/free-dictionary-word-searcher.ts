import { IWordSearcher } from "./word-searcher";
import { IWordDefinition } from "@/domain";
import { IJsonHttpClient } from "./json-http-client";
import { HTTPError } from "got";

// https://github.com/meetDeveloper/freeDictionaryAPI
interface IFreeDictionaryApiWord {
  word: string;
  phonetic?: string;
  meanings: IFreeDictionaryApiMeaning[];
}

interface IFreeDictionaryApiMeaning {
  partOfSpeech: string;
  definitions: IFreeDictionaryApiDefinition[];
}

interface IFreeDictionaryApiDefinition {
  definition: string;
}

export class FreeDictionaryWordSearcher implements IWordSearcher {
  constructor(private readonly client: IJsonHttpClient) {}

  public async search(word: string): Promise<IWordDefinition | null> {
    let response: unknown;

    try {
      response = await this.client.get(
        `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`
      );
    } catch (error) {
      if (error instanceof HTTPError && error.response.statusCode === 404) {
        return null;
      }

      throw error;
    }

    return {
      etymologies: (response as IFreeDictionaryApiWord[]).map((definition) => ({
        partsOfSpeech: definition.meanings.map((meaning) => ({
          attributes: [],
          definitions: meaning.definitions.map((definition) => ({
            description: definition.definition,
            examples: [],
          })),
          partOfSpeech: meaning.partOfSpeech,
        })),
        pronunciation: definition.phonetic ?? null,
        word: definition.word,
      })),
    };
  }
}
