import { toArray } from "@raviqqe/hidash/promise.js";
import { it, expect, beforeEach } from "vitest";
import { FlashcardWordListLister } from "./flashcard-word-list-lister.js";
import { WordListLister } from "./word-list-lister.js";
import {
  authenticationController,
  wordListRepository,
} from "@/infrastructure/test.js";

const defaultList = { id: "1", name: "foo", time: new Date() };

const lister = new FlashcardWordListLister(
  new WordListLister(authenticationController, wordListRepository),
  wordListRepository
);

beforeEach(() => {
  wordListRepository.countWords.mockResolvedValue(1);
});

it("lists nothing", async () => {
  authenticationController.isSignedIn.mockResolvedValue(true);

  const iterator = lister.list()[Symbol.asyncIterator]();

  expect((await iterator.next()).done).toEqual(true);
});

it("lists a list", async () => {
  const list = defaultList;

  authenticationController.isSignedIn.mockResolvedValue(true);
  wordListRepository.list.mockImplementation(async function* () {
    yield [list];
  });

  const iterator = lister.list()[Symbol.asyncIterator]();

  expect((await iterator.next()).value).toEqual([list]);
  expect((await iterator.next()).done).toEqual(true);
});

it("does not list any empty list", async () => {
  const list = defaultList;

  authenticationController.isSignedIn.mockResolvedValue(true);
  wordListRepository.list.mockImplementation(async function* () {
    yield [list];
  });
  wordListRepository.countWords.mockResolvedValue(0);

  expect(await toArray(lister.list())).toEqual([]);
});

it("lists two lists", async () => {
  const lists = [
    { ...defaultList, id: "1", name: "foo" },
    { ...defaultList, id: "2", name: "bar" },
  ];

  authenticationController.isSignedIn.mockResolvedValue(true);
  wordListRepository.list.mockImplementation(async function* () {
    yield lists;
  });

  const iterator = lister.list()[Symbol.asyncIterator]();

  expect((await iterator.next()).value).toEqual(lists);
  expect((await iterator.next()).done).toEqual(true);
});
