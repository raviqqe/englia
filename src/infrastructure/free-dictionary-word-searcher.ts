import { IWordSearcher } from "./word-searcher";
import { IWordDefinition } from "@/domain";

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
  public async search(word: string): Promise<IWordDefinition | null> {
    const response = await fetch(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`
    );

    return response.status === 200
      ? {
          etymologies: (
            (await response.json()) as IFreeDictionaryApiWord[]
          ).map((definition) => ({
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
        }
      : null;
  }
}
