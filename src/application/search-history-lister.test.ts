import { it, expect } from "vitest";
import { SearchHistoryLister } from "./search-history-lister.js";
import { SubscriptionChecker } from "./subscription-checker.js";
import { user } from "@/domain/test/index.js";
import {
  authenticationController,
  currentUserRepository,
  localSearchHistoryRepository,
  remoteSearchHistoryRepository,
} from "@/infrastructure/test/index.js";

const buildLister = (searchHistoryLimit: number) =>
  new SearchHistoryLister(
    new SubscriptionChecker(authenticationController, currentUserRepository),
    authenticationController,
    localSearchHistoryRepository,
    remoteSearchHistoryRepository,
    searchHistoryLimit
  );

it("lists a word from a local repository", async () => {
  const word = { time: new Date(), word: "foo" };

  localSearchHistoryRepository.list.mockImplementation(async function* () {
    yield [word];
  });

  const iterator = buildLister(1).list()[Symbol.asyncIterator]();

  expect((await iterator.next()).value).toEqual([word]);
  expect((await iterator.next()).done).toEqual(true);
});

it("lists a word from a remote repository", async () => {
  const word = { time: new Date(), word: "foo" };

  authenticationController.isSignedIn.mockResolvedValue(true);
  remoteSearchHistoryRepository.list.mockImplementation(async function* () {
    yield [word];
  });

  const iterator = buildLister(1).list()[Symbol.asyncIterator]();

  expect((await iterator.next()).value).toEqual([word]);
  expect((await iterator.next()).done).toEqual(true);
});

it("lists two words in a batch", async () => {
  const words = ["foo", "bar"].map((word) => ({ time: new Date(), word }));

  localSearchHistoryRepository.list.mockImplementation(async function* () {
    yield words;
  });

  const iterator = buildLister(2).list()[Symbol.asyncIterator]();

  expect((await iterator.next()).value).toEqual(words);
  expect((await iterator.next()).done).toEqual(true);
});

it("lists two words in two batches", async () => {
  const words = ["foo", "bar"].map((word) => ({ time: new Date(), word }));

  localSearchHistoryRepository.list.mockImplementation(async function* () {
    yield [words[0]!];
    yield [words[1]!];
  });

  const iterator = buildLister(2).list()[Symbol.asyncIterator]();

  expect((await iterator.next()).value).toEqual([words[0]]);
  expect((await iterator.next()).value).toEqual([words[1]]);
  expect((await iterator.next()).done).toEqual(true);
});

it("lists a word from a batch of two words", async () => {
  const words = ["foo", "bar"].map((word) => ({ time: new Date(), word }));

  localSearchHistoryRepository.list.mockImplementation(async function* () {
    yield words;
  });

  const iterator = buildLister(1).list()[Symbol.asyncIterator]();

  expect((await iterator.next()).value).toEqual([words[0]]);
  expect((await iterator.next()).done).toEqual(true);
});

it("lists infinite words from a remote repository for a subscribed user", async () => {
  const word = { time: new Date(), word: "foo" };

  authenticationController.isSignedIn.mockResolvedValue(true);
  currentUserRepository.find.mockResolvedValue({
    ...user,
    subscribed: true,
  });
  remoteSearchHistoryRepository.list.mockImplementation(async function* () {
    while (true) {
      yield [word];
    }
  });

  const iterator = buildLister(1).list()[Symbol.asyncIterator]();

  expect((await iterator.next()).value).toEqual([word]);
  expect((await iterator.next()).value).toEqual([word]);
});

it("caches subscription check", async () => {
  const lister = buildLister(1);
  const word = { time: new Date(), word: "foo" };

  authenticationController.isSignedIn.mockResolvedValue(true);
  currentUserRepository.find.mockResolvedValue({ ...user, subscribed: true });
  remoteSearchHistoryRepository.list.mockImplementation(async function* () {
    yield [word, word];
  });

  let iterator = lister.list()[Symbol.asyncIterator]();

  expect((await iterator.next()).value).toHaveLength(2);
  expect((await iterator.next()).done).toEqual(true);

  currentUserRepository.find.mockResolvedValue({ ...user, subscribed: false });

  iterator = lister.list()[Symbol.asyncIterator]();

  expect((await iterator.next()).value).toHaveLength(2);
  expect((await iterator.next()).done).toEqual(true);

  iterator = lister.list()[Symbol.asyncIterator]();

  expect((await iterator.next()).value).toHaveLength(1);
  expect((await iterator.next()).done).toEqual(true);
});
