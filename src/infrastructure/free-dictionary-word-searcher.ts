import { IWordSearcher } from "./word-searcher";
import { IWordDefinition } from "@/domain";
import { IJsonHttpClient } from "./json-http-client";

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
    const response = await this.client.get(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`
    );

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
