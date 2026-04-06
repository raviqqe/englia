import type {
  WordList,
  WordListInput,
  WordListUpdate,
} from "@dictionary/domain";
import { sortBy } from "@raviqqe/loscore";
import { defer, filter } from "@raviqqe/loscore/async";
import type { CachedRepository } from "./cached-repository.js";
import type { WordListRepository } from "./word-list-repository.js";

export class CachedWordListRepository
  implements CachedRepository, WordListRepository
{
  readonly countWords = defer<number, (id: string) => Promise<number>>(
    (id: string) => this.#repository.countWords(id),
  );

  readonly #repository: WordListRepository;
  #lists: Record<string, WordList> = {};
  #words: Record<string, Set<string>> = {};

  constructor(repository: WordListRepository) {
    this.#repository = repository;
  }

  list(): AsyncIterable<WordList[]> {
    return filter(this.#listRaw(), (lists) => !!lists.length);
  }

  async count(): Promise<number> {
    return this.#repository.count();
  }

  async find(id: string): Promise<WordList | null> {
    return this.#lists[id] ?? this.#repository.find(id);
  }

  async create(input: WordListInput): Promise<string> {
    const id = await this.#repository.create(input);
    const list = await this.#repository.find(id);

    if (list) {
      this.#lists[id] = list;
    }

    return id;
  }

  async update(id: string, update: Partial<WordListUpdate>): Promise<void> {
    await this.#repository.update(id, update);

    const list = this.#lists[id];

    if (!list) {
      return;
    }

    this.#lists[id] = { ...list, ...update };
  }

  async delete(id: string): Promise<void> {
    await this.#repository.delete(id);

    delete this.#lists[id];
  }

  listWords(id: string): AsyncIterable<string[]> {
    return filter(this.#listRawWords(id), (words) => !!words.length);
  }

  async listAllWords(id: string): Promise<string[]> {
    const count = await this.countWords(id);
    const set = this.#words[id];

    if (set && set.size >= count) {
      return [...set].sort();
    }

    const words = await this.#repository.listAllWords(id);

    for (const word of words) {
      (this.#words[id] ??= new Set()).add(word);
    }

    return words.sort();
  }

  async createWord(id: string, word: string): Promise<void> {
    await this.#repository.createWord(id, word);

    (this.#words[id] ??= new Set()).add(word);
  }

  async deleteWord(id: string, word: string): Promise<void> {
    await this.#repository.deleteWord(id, word);

    (this.#words[id] ??= new Set()).delete(word);
  }

  async containsWord(id: string, word: string): Promise<boolean> {
    return (
      this.#words[id]?.has(word) || this.#repository.containsWord(id, word)
    );
  }

  async clearCache(): Promise<void> {
    this.#lists = {};
    this.#words = {};
  }

  async *#listRaw(): AsyncIterable<WordList[]> {
    const lists = sortBy(
      Object.values(this.#lists),
      ({ time }) => time,
    ).reverse();

    yield lists;

    for await (let lists of this.#repository.list()) {
      lists = lists.filter(({ id }) => !this.#lists[id]);

      this.#lists = {
        ...this.#lists,
        ...Object.fromEntries(lists.map((list) => [list.id, list])),
      };

      yield lists;
    }
  }

  async *#listRawWords(id: string): AsyncIterable<string[]> {
    const words = [...(this.#words[id] ?? [])].sort();

    yield words;

    for await (let words of this.#repository.listWords(id)) {
      words = words.filter((word) => !this.#words[id]?.has(word));

      for (const word of words) {
        (this.#words[id] ??= new Set()).add(word);
      }

      yield words;
    }
  }
}
