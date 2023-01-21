import { IDefinition } from "@/domain";
import { IWordSearcher } from "./word-searcher";

// https://github.com/meetDeveloper/freeDictionaryAPI
interface IFreeDictionaryApiDefinition {
  word: string;
  phonetic: string;
  meanings: IFreeDictionaryApiMeaning[];
}

interface IFreeDictionaryApiMeaning {
  partOfSpeech: string;
  definition: string;
  example: string;
}

export class FreeDictionaryWordSearcher implements IWordSearcher {
  public async search(word: string): Promise<IDefinition> {
    const [definition] = (await (
      await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`)
    ).json()) as IFreeDictionaryApiDefinition[];

    return {
      phonetic: definition.phonetic,
      meanings: definition.meanings.map((meaning) => ({
        partOfSpeech: meaning.partOfSpeech,
        description: meaning.definition,
        examples: [meaning.example],
      })),
    };
  }
}
