import { it, expect, beforeEach } from "vitest";
import { CachedWordListRepository } from "./cached-word-list-repository.js";
import { wordListRepository } from "./test/word-list-repository.js";
import { type WordListRepository } from "./word-list-repository.js";

const input = { name: "foo", time: new Date() };
const list = { id: "1", ...input };
let repository: WordListRepository;

beforeEach(() => {
  repository = new CachedWordListRepository(wordListRepository);
});

it("creates a list", async () => {
  wordListRepository.create.mockResolvedValue(list.id);
  wordListRepository.find.mockResolvedValue(list);

  await repository.create(input);

  expect(await repository.find(list.id)).toEqual(
    expect.objectContaining(input),
  );
});

it("updates a list", async () => {
  wordListRepository.create.mockResolvedValue(list.id);
  wordListRepository.find.mockResolvedValue(list);

  await repository.create(input);
  await repository.update(list.id, { name: "bar" });

  expect(await repository.find(list.id)).toEqual(
    expect.objectContaining({ name: "bar" }),
  );
});

it("deletes a list", async () => {
  wordListRepository.create.mockResolvedValue(list.id);
  wordListRepository.find.mockResolvedValueOnce(list);

  await repository.create(input);
  await repository.delete(list.id);

  expect(await repository.find(list.id)).toBe(null);
});

it("lists a list", async () => {
  wordListRepository.list.mockImplementation(async function* () {
    yield [list];
  });

  const iterator = repository.list()[Symbol.asyncIterator]();

  expect((await iterator.next()).value).toEqual([list]);
  expect((await iterator.next()).done).toEqual(true);
});

it("lists lists from cache", async () => {
  const oldList = { id: "2", name: "bar", time: new Date(0) };

  wordListRepository.list.mockImplementation(async function* () {
    yield [oldList];
    yield [list];
  });

  let iterator = repository.list()[Symbol.asyncIterator]();

  expect((await iterator.next()).value).toEqual([oldList]);
  expect((await iterator.next()).value).toEqual([list]);
  expect((await iterator.next()).done).toEqual(true);

  iterator = repository.list()[Symbol.asyncIterator]();

  expect((await iterator.next()).value).toEqual([list, oldList]);
  expect((await iterator.next()).done).toEqual(true);
});

it("lists lists after creation", async () => {
  const existingList = { ...list, id: "2", name: "bar" };
  wordListRepository.create.mockResolvedValue(list.id);
  wordListRepository.find.mockResolvedValue(list);
  wordListRepository.list.mockImplementation(async function* () {
    yield [existingList];
  });

  await repository.create(input);
  const iterator = repository.list()[Symbol.asyncIterator]();

  expect((await iterator.next()).value).toEqual([list]);
  expect((await iterator.next()).value).toEqual([existingList]);
  expect((await iterator.next()).done).toEqual(true);
});

it("lists sorted lists from cache after creation", async () => {
  const oldInput = { name: "bar", time: new Date(0) };
  const oldList = { ...oldInput, id: "2" };

  wordListRepository.create.mockResolvedValue(oldList.id);
  wordListRepository.find.mockResolvedValue(oldList);
  await repository.create(oldInput);
  wordListRepository.create.mockResolvedValue(list.id);
  wordListRepository.find.mockResolvedValue(list);
  await repository.create(input);

  const iterator = repository.list()[Symbol.asyncIterator]();

  expect((await iterator.next()).value).toEqual([list, oldList]);
  expect((await iterator.next()).done).toEqual(true);
});

it("does not list duplicate lists", async () => {
  wordListRepository.create.mockResolvedValue(list.id);
  wordListRepository.find.mockResolvedValue(list);
  wordListRepository.list.mockImplementation(async function* () {
    yield [list];
  });

  await repository.create(input);
  const iterator = repository.list()[Symbol.asyncIterator]();

  expect((await iterator.next()).value).toEqual([list]);
  expect((await iterator.next()).done).toEqual(true);
});

it("creates a word", async () => {
  await repository.createWord("1", "foo");

  const iterator = repository.listWords(list.id)[Symbol.asyncIterator]();

  expect((await iterator.next()).value).toEqual(["foo"]);
});

it("creates words", async () => {
  await repository.createWord("1", "foo");
  await repository.createWord("1", "bar");

  const iterator = repository.listWords(list.id)[Symbol.asyncIterator]();

  expect((await iterator.next()).value).toEqual(["bar", "foo"]);
});

it("deletes a word", async () => {
  await repository.createWord("1", "foo");
  await repository.createWord("1", "bar");
  await repository.deleteWord("1", "bar");

  const iterator = repository.listWords(list.id)[Symbol.asyncIterator]();

  expect((await iterator.next()).value).toEqual(["foo"]);
});

it("checks if a list contains a word", async () => {
  expect(await repository.containsWord("1", "foo")).toBe(false);

  await repository.createWord("1", "foo");

  expect(await repository.containsWord("1", "foo")).toBe(true);
});

it("checks if a list contains a word without cache", async () => {
  wordListRepository.containsWord.mockResolvedValue(true);

  expect(await repository.containsWord("1", "foo")).toBe(true);
});

it("lists a word", async () => {
  wordListRepository.listWords.mockImplementation(async function* () {
    yield ["foo"];
  });

  const iterator = repository.listWords(list.id)[Symbol.asyncIterator]();

  expect((await iterator.next()).value).toEqual(["foo"]);
});

it("lists words", async () => {
  wordListRepository.listWords.mockImplementation(async function* () {
    yield ["foo", "bar"];
  });

  const iterator = repository.listWords(list.id)[Symbol.asyncIterator]();

  expect((await iterator.next()).value).toEqual(["foo", "bar"]);
});

it("lists words from cache", async () => {
  wordListRepository.listWords.mockImplementation(async function* () {
    yield ["foo"];
    yield ["bar"];
  });

  let iterator = repository.listWords(list.id)[Symbol.asyncIterator]();

  expect((await iterator.next()).value).toEqual(["foo"]);
  expect((await iterator.next()).value).toEqual(["bar"]);
  expect((await iterator.next()).done).toBe(true);

  iterator = repository.listWords(list.id)[Symbol.asyncIterator]();

  expect((await iterator.next()).value).toEqual(["bar", "foo"]);
  expect((await iterator.next()).done).toBe(true);
});

it("lists words after creation", async () => {
  await repository.createWord("1", "foo");
  wordListRepository.listWords.mockImplementation(async function* () {
    yield ["bar"];
  });

  const iterator = repository.listWords(list.id)[Symbol.asyncIterator]();

  expect((await iterator.next()).value).toEqual(["foo"]);
  expect((await iterator.next()).value).toEqual(["bar"]);
});

it("lists sorted words from cache", async () => {
  await repository.createWord("1", "foo");
  await repository.createWord("1", "bar");

  const iterator = repository.listWords(list.id)[Symbol.asyncIterator]();

  expect((await iterator.next()).value).toEqual(["bar", "foo"]);
});

it("does not list duplicate words", async () => {
  await repository.createWord("1", "foo");
  wordListRepository.listWords.mockImplementation(async function* () {
    yield ["foo"];
  });

  const iterator = repository.listWords(list.id)[Symbol.asyncIterator]();

  expect((await iterator.next()).value).toEqual(["foo"]);
  expect((await iterator.next()).done).toEqual(true);
});

it("lists all words", async () => {
  wordListRepository.listAllWords.mockImplementation(async () => [
    "foo",
    "bar",
  ]);

  expect(await repository.listAllWords(list.id)).toEqual(["bar", "foo"]);
});

it("lists all words from cache", async () => {
  wordListRepository.listAllWords.mockImplementationOnce(async () => [
    "foo",
    "bar",
    "baz",
  ]);

  await repository.listAllWords(list.id);

  wordListRepository.listAllWords.mockImplementation(async () => []);

  expect(await repository.listAllWords(list.id)).toEqual(["bar", "baz", "foo"]);
});
