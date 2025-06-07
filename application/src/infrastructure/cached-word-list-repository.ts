import {
  type WordList,
  type WordListInput,
  type WordListUpdate,
} from "@dictionary/domain";
import { sortBy } from "@raviqqe/loscore";
import { defer, filter } from "@raviqqe/loscore/async";
import { type CachedRepository } from "./cached-repository.js";
import { type WordListRepository } from "./word-list-repository.js";

export class CachedWordListRepository
  implements CachedRepository, WordListRepository {
  public readonly countWords = defer<number, (id: string) => Promise<number>>(
    (id: string) => this.repository.countWords(id),
  );

  private readonly repository: WordListRepository;
  private lists: Record<string, WordList> = {};
  private words: Record<string, Set<string>> = {};

  constructor(repository: WordListRepository) {
    this.repository = repository;
  }

  public list(): AsyncIterable<WordList[]> {
    return filter(this.listRaw(), (lists) => !!lists.length);
  }

  public async count(): Promise<number> {
    return this.repository.count();
  }

  public async find(id: string): Promise<WordList | null> {
    return this.lists[id] ?? this.repository.find(id);
  }

  public async create(input: WordListInput): Promise<string> {
    const id = await this.repository.create(input);
    const list = await this.repository.find(id);

    if (list) {
      this.lists[id] = list;
    }

    return id;
  }

  public async update(
    id: string,
    update: Partial<WordListUpdate>,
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
    return filter(this.listRawWords(id), (words) => !!words.length);
  }

  public async listAllWords(id: string): Promise<string[]> {
    const count = await this.countWords(id);
    const set = this.words[id];

    if (set && set.size >= count) {
      return [...set].sort();
    }

    const words = await this.repository.listAllWords(id);

    for (const word of words) {
      (this.words[id] ??= new Set()).add(word);
    }

    return words.sort();
  }

  public async createWord(id: string, word: string): Promise<void> {
    await this.repository.createWord(id, word);

    (this.words[id] ??= new Set()).add(word);
  }

  public async deleteWord(id: string, word: string): Promise<void> {
    await this.repository.deleteWord(id, word);

    (this.words[id] ??= new Set()).delete(word);
  }

  public async containsWord(id: string, word: string): Promise<boolean> {
    // eslint-disable-next-line @typescript-eslint/prefer-nullish-coalescing
    return this.words[id]?.has(word) || this.repository.containsWord(id, word);
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  public async clearCache(): Promise<void> {
    this.lists = {};
    this.words = {};
  }

  private async *listRaw(): AsyncIterable<WordList[]> {
    const lists = sortBy(
      Object.values(this.lists),
      ({ time }) => time,
    ).reverse();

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
