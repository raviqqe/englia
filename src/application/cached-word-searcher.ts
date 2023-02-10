import { IEtymology, IWordDefinition } from "@/domain";
import { IWordSearcher, ICache } from "@/infrastructure";

export class CachedWordSearcher implements IWordSearcher {
  constructor(
    private readonly wordSearcher: IWordSearcher,
    private readonly cache: ICache<IWordDefinition>
  ) {}

  public async search(word: string): Promise<IEtymology[]> {
    const definition = await this.cache.get(word);

    if (definition) {
      return definition.etymologies;
    }

    const etymologies = await this.wordSearcher.search(word);

    await this.cache.set(word, { etymologies: etymologies });

    return etymologies;
  }
}
