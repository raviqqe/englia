import { IWordDefinition } from "@/domain";
import { IWordSearcher } from "./word-searcher";

// https://github.com/meetDeveloper/freeDictionaryAPI
interface IFreeDictionaryApiWord {
  word: string;
  phonetic: string;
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
  public async search(word: string): Promise<IWordDefinition> {
    const [wordEntry] = (await (
      await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`)
    ).json()) as IFreeDictionaryApiWord[];

    return {
      phonetic: wordEntry.phonetic,
      meanings: wordEntry.meanings.map((meaning) => ({
        partOfSpeech: meaning.partOfSpeech,
        definitions: meaning.definitions.map((definition) => ({
          description: definition.definition,
        })),
      })),
    };
  }
}
