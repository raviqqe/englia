import { afterEach, expect, it } from "vitest";
import { LocalSearchHistoryRepository } from "./local-search-history-repository.js";

afterEach(async () => {
  window.localStorage.clear();
});

it("creates a word", async () => {
  const repository = new LocalSearchHistoryRepository(10);

  await repository.create("foo");
});

it("lists no word", async () => {
  const repository = new LocalSearchHistoryRepository(10);

  expect(await Array.fromAsync(repository.list())).toEqual([[]]);
});

it("lists a word", async () => {
  const repository = new LocalSearchHistoryRepository(10);

  await repository.create("foo");

  expect(await Array.fromAsync(repository.list())).toEqual([
    [{ time: expect.any(Date), word: "foo" }],
  ]);
});

it("lists two words", async () => {
  const repository = new LocalSearchHistoryRepository(10);

  await repository.create("foo");
  await repository.create("bar");

  expect(await Array.fromAsync(repository.list())).toEqual([
    [
      { time: expect.any(Date), word: "bar" },
      { time: expect.any(Date), word: "foo" },
    ],
  ]);
});
