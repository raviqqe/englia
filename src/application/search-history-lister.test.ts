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

it("lists two words", async () => {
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
});

it("lists two words from two batches", async () => {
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
