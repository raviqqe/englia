import { type WordList } from "@dictionary/domain";
import { filter } from "@raviqqe/loscore/async";
import { type WordListLister } from "./word-list-lister.js";
import { type WordListRepository } from "~/infrastructure.js";

export class FlashcardWordListLister {
  private readonly wordListLister: WordListLister;
  private readonly wordListRepository: WordListRepository;

  constructor(
    wordListLister: WordListLister,
    wordListRepository: WordListRepository,
  ) {
    this.wordListLister = wordListLister;
    this.wordListRepository = wordListRepository;
  }

  public list(): AsyncIterable<WordList[]> {
    return filter(this.listRaw(), (lists) => lists.length);
  }

  private async *listRaw(): AsyncIterable<WordList[]> {
    for await (const lists of this.wordListLister.list()) {
      yield (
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
        .map(([list]) => list);
    }
  }
}
