import { CachedSearchHistoryRepository } from "./cached-search-history-repository";
import { searchHistoryRepository } from "./test/search-history-repository";
import { it, expect } from "vitest";

it("creates a word", async () => {
  const word = "foo";
  const repository = new CachedSearchHistoryRepository(searchHistoryRepository);

  await repository.create(word);

  const iterable = repository.list()[Symbol.asyncIterator]();

  expect((await iterable.next()).value).toEqual([
    expect.objectContaining({ word: word }),
  ]);
});

it("deletes a word", async () => {
  const word = "foo";
  const repository = new CachedSearchHistoryRepository(searchHistoryRepository);

  await repository.create(word);
  await repository.delete();

  const iterable = repository.list()[Symbol.asyncIterator]();

  expect((await iterable.next()).done).toBe(true);
});

it("lists words", async () => {
  searchHistoryRepository.list.mockImplementation(async function* () {
    yield [{ time: new Date(), word: "foo" }];
    yield [{ time: new Date(), word: "bar" }];
    yield [{ time: new Date(), word: "baz" }];
  });
  const repository = new CachedSearchHistoryRepository(searchHistoryRepository);

  let iterable = repository.list()[Symbol.asyncIterator]();

  expect((await iterable.next()).value).toEqual([
    expect.objectContaining({ word: "foo" }),
  ]);
  expect((await iterable.next()).value).toEqual([
    expect.objectContaining({ word: "bar" }),
  ]);
  expect((await iterable.next()).value).toEqual([
    expect.objectContaining({ word: "baz" }),
  ]);

  iterable = repository.list()[Symbol.asyncIterator]();

  expect((await iterable.next()).value).toEqual([
    expect.objectContaining({ word: "foo" }),
    expect.objectContaining({ word: "bar" }),
    expect.objectContaining({ word: "baz" }),
  ]);
});

it("lists created words", async () => {
  searchHistoryRepository.list.mockImplementation(async function* () {
    yield [{ time: new Date(), word: "foo" }];
    yield [{ time: new Date(), word: "bar" }];
    yield [{ time: new Date(), word: "baz" }];
  });
  const repository = new CachedSearchHistoryRepository(searchHistoryRepository);

  await repository.create("bar");
  await repository.create("foo");

  let iterable = repository.list()[Symbol.asyncIterator]();

  expect((await iterable.next()).value).toEqual([
    expect.objectContaining({ word: "foo" }),
    expect.objectContaining({ word: "bar" }),
  ]);
  expect((await iterable.next()).value).toEqual([
    expect.objectContaining({ word: "baz" }),
  ]);

  iterable = repository.list()[Symbol.asyncIterator]();

  expect((await iterable.next()).value).toEqual([
    expect.objectContaining({ word: "foo" }),
    expect.objectContaining({ word: "bar" }),
    expect.objectContaining({ word: "baz" }),
  ]);
});
