import { IEtymology } from "@/domain";
import { IWordSearcher, ICache } from "@/infrastructure";

// TODO Rename this to IWordDefinition and put it into a domain directory.
interface IWordResult {
  definitions: IEtymology[];
}

export class CachedWordSearcher implements IWordSearcher {
  constructor(
    private readonly wordSearcher: IWordSearcher,
    private readonly cache: ICache<IWordResult>
  ) {}

  public async search(word: string): Promise<IEtymology[]> {
    const result = await this.cache.get(word);

    if (result) {
      return result.definitions;
    }

    const definitions = await this.wordSearcher.search(word);

    await this.cache.set(word, { definitions });

    return definitions;
  }
}
