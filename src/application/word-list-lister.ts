import { flatSlice, defer, filter } from "@raviqqe/hidash";
import { type SubscriptionChecker } from "./subscription-checker";
import { type WordList } from "@/domain";
import {
  type AuthenticationController,
  type WordListRepository,
} from "@/infrastructure";
import { compact } from "lodash-unified";

export class WordListLister {
  private readonly isUserSubscribed = defer(() =>
    this.subscriptionChecker.check()
  );

  constructor(
    private readonly authenticationController: AuthenticationController,
    private readonly subscriptionChecker: SubscriptionChecker,
    private readonly wordListRepository: WordListRepository,
    private readonly limit: number
  ) {}

  public list(): AsyncIterable<WordList[]> {
    return filter(this.listRaw(), (lists) => !!lists.length);
  }

  private async *listRaw(): AsyncIterable<WordList[]> {
    if (!(await this.authenticationController.isSignedIn())) {
      throw new Error("User is not signed in.");
    }

    for await (const lists of flatSlice(
      this.wordListRepository.list(),
      0,
      (await this.isUserSubscribed()) ? Infinity : this.limit
    )) {
      yield compact(
        (
          await Promise.all(
            lists.map(
              async (list): Promise<[WordList, number]> => [
                list,
                await this.wordListRepository.countWords(list.id),
              ]
            )
          )
        )
          .filter(([, count]) => count)
          .map(([list]) => list)
      );
    }
  }
}
