import { IWordListRepository } from "./word-list-repository";
import { IWordList, IWordListUpdate, IWordListInput } from "@/domain";
import { sortBy } from "lodash-unified";

export class CachedWordListRepository implements IWordListRepository {
  private lists: Record<string, IWordList> = {};
  private words: Record<string, Set<string>> = {};

  constructor(private readonly repository: IWordListRepository) {}

  public async *list(): AsyncIterable<IWordList[]> {
    const lists = sortBy(Object.values(this.lists), "time").reverse();

    if (lists.length) {
      yield sortBy(Object.values(this.lists), "time").reverse();
    }

    for await (let lists of this.repository.list()) {
      lists = lists.filter(({ id }) => !this.lists[id]);

      if (!lists.length) {
        continue;
      }

      this.lists = {
        ...this.lists,
        ...Object.fromEntries(lists.map((list) => [list.id, list])),
      };

      yield lists;
    }
  }

  public async count(): Promise<number> {
    return this.repository.count();
  }

  public async find(id: string): Promise<IWordList | null> {
    return this.lists[id] ?? this.repository.find(id);
  }

  public async create(input: IWordListInput): Promise<string> {
    const id = await this.repository.create(input);
    const list = await this.repository.find(id);

    if (list) {
      this.lists[id] = list;
    }

    return id;
  }

  public async update(
    id: string,
    update: Partial<IWordListUpdate>
  ): Promise<void> {
    await this.repository.update(id, update);

    const list = this.lists[id];

    if (!list) {
      return;
    }

    this.lists[id] = { ...list, ...update };
  }

  public async delete(id: string): Promise<void> {
    await this.repository.delete(id);

    delete this.lists[id];
  }

  public async *listWords(id: string): AsyncIterable<string[]> {
    yield [...(this.words[id] ?? [])].sort();

    for await (let words of this.repository.listWords(id)) {
      words = words.filter((word) => !this.words[id]?.has(word));

      if (!words.length) {
        continue;
      }

      for (const word of words) {
        this.words[id]?.add(word);
      }

      yield words;
    }
  }

  public async createWord(id: string, word: string): Promise<void> {
    await this.repository.createWord(id, word);

    if (!this.words[id]) {
      this.words[id] = new Set();
    }

    this.words[id]?.add(word);
  }

  public async deleteWord(id: string, word: string): Promise<void> {
    await this.repository.deleteWord(id, word);

    if (!this.words[id]) {
      this.words[id] = new Set();
    }

    this.words[id]?.delete(word);
  }
}
