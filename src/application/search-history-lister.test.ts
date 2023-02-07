import { it, expect } from "vitest";
import {
  authenticationController,
  localSearchHistoryRepository,
  remoteSearchHistoryRepository,
} from "@/infrastructure/test";
import { SearchHistoryLister } from "./search-history-lister";

it("lists a word", async () => {
  const word = { word: "foo", time: new Date() };

  localSearchHistoryRepository.list.mockImplementation(async function* () {
    yield [word];
  });

  const iterator = new SearchHistoryLister(
    authenticationController,
    localSearchHistoryRepository,
    remoteSearchHistoryRepository,
    1
  )
    .list()
    [Symbol.asyncIterator]();

  expect((await iterator.next()).value).toEqual([word]);
  expect((await iterator.next()).done).toEqual(true);
});

it("lists two words in a batch", async () => {
  const words = ["foo", "bar"].map((word) => ({ word, time: new Date() }));

  localSearchHistoryRepository.list.mockImplementation(async function* () {
    yield words;
  });

  const iterator = new SearchHistoryLister(
    authenticationController,
    localSearchHistoryRepository,
    remoteSearchHistoryRepository,
    2
  )
    .list()
    [Symbol.asyncIterator]();

  expect((await iterator.next()).value).toEqual(words);
  expect((await iterator.next()).done).toEqual(true);
});

it("lists two words in two batches", async () => {
  const words = ["foo", "bar"].map((word) => ({ word, time: new Date() }));

  localSearchHistoryRepository.list.mockImplementation(async function* () {
    yield [words[0]!];
    yield [words[1]!];
  });

  const iterator = new SearchHistoryLister(
    authenticationController,
    localSearchHistoryRepository,
    remoteSearchHistoryRepository,
    2
  )
    .list()
    [Symbol.asyncIterator]();

  expect((await iterator.next()).value).toEqual([words[0]]);
  expect((await iterator.next()).value).toEqual([words[1]]);
  expect((await iterator.next()).done).toEqual(true);
});

it("lists a word from a batch of two words", async () => {
  const words = ["foo", "bar"].map((word) => ({ word, time: new Date() }));

  localSearchHistoryRepository.list.mockImplementation(async function* () {
    yield words;
  });

  const iterator = new SearchHistoryLister(
    authenticationController,
    localSearchHistoryRepository,
    remoteSearchHistoryRepository,
    1
  )
    .list()
    [Symbol.asyncIterator]();

  expect((await iterator.next()).value).toEqual([words[0]]);
  expect((await iterator.next()).done).toEqual(true);
});
