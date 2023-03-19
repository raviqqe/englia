import { asyncFilter } from "@raviqqe/hidash";
import { sortBy } from "lodash-unified";
import { type IWordListRepository } from "./word-list-repository";
import {
  type IWordList,
  type IWordListUpdate,
  type IWordListInput,
} from "@/domain";

export class CachedWordListRepository implements IWordListRepository {
  private lists: Record<string, IWordList> = {};
  private readonly words: Record<string, Set<string>> = {};

  constructor(private readonly repository: IWordListRepository) {}

  public list(): AsyncIterable<IWordList[]> {
    return asyncFilter(this.listRaw(), (lists) => !!lists.length);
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

  public listWords(id: string): AsyncIterable<string[]> {
    return asyncFilter(this.listRawWords(id), (words) => !!words.length);
  }

  public async sampleWord(id: string): Promise<string> {
    return this.repository.sampleWord(id);
  }

  public async countWords(id: string): Promise<number> {
    return this.repository.countWords(id);
  }

  public async createWord(id: string, word: string): Promise<void> {
    await this.repository.createWord(id, word);

    (this.words[id] ??= new Set()).add(word);
  }

  public async deleteWord(id: string, word: string): Promise<void> {
    await this.repository.deleteWord(id, word);

    (this.words[id] ??= new Set()).delete(word);
  }

  private async *listRaw(): AsyncIterable<IWordList[]> {
    const lists = sortBy(Object.values(this.lists), "time").reverse();

    yield lists;

    for await (let lists of this.repository.list()) {
      lists = lists.filter(({ id }) => !this.lists[id]);

      this.lists = {
        ...this.lists,
        ...Object.fromEntries(lists.map((list) => [list.id, list])),
      };

      yield lists;
    }
  }

  private async *listRawWords(id: string): AsyncIterable<string[]> {
    const words = [...(this.words[id] ?? [])].sort();

    yield words;

    for await (let words of this.repository.listWords(id)) {
      words = words.filter((word) => !this.words[id]?.has(word));

      for (const word of words) {
        (this.words[id] ??= new Set()).add(word);
      }

      yield words;
    }
  }
}
