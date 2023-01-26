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
  public async search(word: string): Promise<IWordDefinition[]> {
    if (!word) {
      return [];
    }

    const response = await fetch(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`
    );

    return response.status === 200
      ? ((await response.json()) as IFreeDictionaryApiWord[]).map(
          (definition) => ({
            meanings: definition.meanings.map((meaning) => ({
              definitions: meaning.definitions.map((definition) => ({
                description: definition.definition,
              })),
              partOfSpeech: meaning.partOfSpeech,
            })),
            phonetic: definition.phonetic ?? null,
            word: definition.word,
          })
        )
      : [];
  }
}
