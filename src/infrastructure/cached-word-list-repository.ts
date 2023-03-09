import { IWordListRepository } from "./word-list-repository";
import { IWordList, IWordListUpdate, IWordListInput } from "@/domain";

export class CachedWordListRepository implements IWordListRepository {
  private lists?: Record<string, IWordList>;

  constructor(private readonly repository: IWordListRepository) {}

  public async *list(): AsyncIterable<IWordList[]> {
    for await (const lists of this.repository.list()) {
      yield lists;
    }
  }

  public async count(): Promise<number> {
    return this.repository.count();
  }

  public async find(id: string): Promise<IWordList | null> {
    return this.repository.find(id);
  }

  public async create(input: IWordListInput): Promise<string> {
    const id = await this.repository.create(input);
    const list = await this.repository.find(id);

    if (this.lists && list) {
      this.lists[id] = list;
    }

    return id;
  }

  public async update(
    id: string,
    update: Partial<IWordListUpdate>
  ): Promise<void> {
    await this.repository.update(id, update);

    if (!this.lists) {
      return;
    }

    const list = this.lists[id];

    if (!list) {
      return;
    }

    this.lists[id] = { ...list, ...update };
  }

  public async delete(id: string): Promise<void> {
    await this.repository.delete(id);
  }

  public async *listWords(id: string): AsyncIterable<string[]> {
    for await (const lists of this.repository.listWords(id)) {
      yield lists;
    }
  }

  public async createWord(id: string, word: string): Promise<void> {
    await this.repository.createWord(id, word);
  }

  public async deleteWord(id: string, word: string): Promise<void> {
    await this.repository.deleteWord(id, word);
  }
}
