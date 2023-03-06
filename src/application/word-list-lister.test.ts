import { it, expect } from "vitest";
import { SubscriptionChecker } from "./subscription-checker";
import {
  authenticationController,
  currentUserRepository,
  wordListRepository,
} from "@/infrastructure/test";
import { WordListLister } from "./word-list-lister";

const buildLister = (limit: number) =>
  new WordListLister(
    authenticationController,
    new SubscriptionChecker(authenticationController, currentUserRepository),
    wordListRepository,
    limit
  );

it("lists a nothing", async () => {
  authenticationController.isSignedIn.mockResolvedValue(true);

  const iterator = buildLister(1).list()[Symbol.asyncIterator]();

  expect((await iterator.next()).value).toEqual([]);
  expect((await iterator.next()).done).toEqual(true);
});

it("lists a list", async () => {
  const word = { time: new Date(), word: "foo" };

  localSearchHistoryRepository.list.mockImplementation(async function* () {
    yield [word];
  });

  const iterator = buildLister(1).list()[Symbol.asyncIterator]();

  expect((await iterator.next()).value).toEqual([word]);
  expect((await iterator.next()).done).toEqual(true);
});
