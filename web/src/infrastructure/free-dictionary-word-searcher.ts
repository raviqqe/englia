import { IWordSearcher } from "./word-searcher";
import { IWordDefinition } from "@/domain";
import { isArray } from "lodash";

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
    const definitions = (await (
      await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`)
    ).json()) as IFreeDictionaryApiWord[] | Record<string, unknown>;

    return isArray(definitions)
      ? definitions.map((definition) => ({
          meanings: definition.meanings.map((meaning) => ({
            definitions: meaning.definitions.map((definition) => ({
              description: definition.definition,
            })),
            partOfSpeech: meaning.partOfSpeech,
          })),
          phonetic: definition.phonetic ?? null,
          word: definition.word,
        }))
      : [];
  }
}
