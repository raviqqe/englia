import { filter } from "@raviqqe/hidash/promise";
import { compact } from "lodash-unified";
import { type WordListLister } from "./word-list-lister.js";
import { type WordList } from "@/domain.js";
import { type WordListRepository } from "@/infrastructure.js";

export class FlashcardWordListLister {
  constructor(
    private readonly wordListLister: WordListLister,
    private readonly wordListRepository: WordListRepository,
  ) {}

  public list(): AsyncIterable<WordList[]> {
    return filter(this.listRaw(), (lists) => lists.length);
  }

  private async *listRaw(): AsyncIterable<WordList[]> {
    for await (const lists of this.wordListLister.list()) {
      yield compact(
        (
          await Promise.all(
            lists.map(
              async (list): Promise<[WordList, number]> => [
                list,
                await this.wordListRepository.countWords(list.id),
              ],
            ),
          )
        )
          .filter(([, count]) => count)
          .map(([list]) => list),
      );
    }
  }
}
