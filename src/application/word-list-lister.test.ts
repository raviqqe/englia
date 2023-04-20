import { toArray } from "@raviqqe/hidash/dist/promise";
import { it, expect, beforeEach } from "vitest";
import { SubscriptionChecker } from "./subscription-checker";
import { WordListLister } from "./word-list-lister";
import {
  authenticationController,
  currentUserRepository,
  wordListRepository,
} from "@/infrastructure/test";

const defaultList = { id: "1", name: "foo", time: new Date() };

const buildLister = (limit: number) =>
  new WordListLister(
    authenticationController,
    new SubscriptionChecker(authenticationController, currentUserRepository),
    wordListRepository,
    limit
  );

beforeEach(() => {
  wordListRepository.countWords.mockResolvedValue(1);
});

it("lists nothing", async () => {
  authenticationController.isSignedIn.mockResolvedValue(true);

  const iterator = buildLister(1).list()[Symbol.asyncIterator]();

  expect((await iterator.next()).done).toEqual(true);
});

it("lists a list", async () => {
  const list = defaultList;

  authenticationController.isSignedIn.mockResolvedValue(true);
  wordListRepository.list.mockImplementation(async function* () {
    yield [list];
  });

  const iterator = buildLister(1).list()[Symbol.asyncIterator]();

  expect((await iterator.next()).value).toEqual([list]);
  expect((await iterator.next()).done).toEqual(true);
});

it("lists an empty list", async () => {
  const list = defaultList;

  authenticationController.isSignedIn.mockResolvedValue(true);
  wordListRepository.list.mockImplementation(async function* () {
    yield [list];
  });
  wordListRepository.countWords.mockResolvedValue(0);

  expect(await toArray(buildLister(1).list())).toEqual([[list]]);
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

  const iterator = buildLister(2).list()[Symbol.asyncIterator]();

  expect((await iterator.next()).value).toEqual(lists);
  expect((await iterator.next()).done).toEqual(true);
});

it("lists two lists from two batches", async () => {
  const lists = [
    { ...defaultList, id: "1", name: "foo" },
    { ...defaultList, id: "2", name: "bar" },
  ];

  authenticationController.isSignedIn.mockResolvedValue(true);
  wordListRepository.list.mockImplementation(async function* () {
    yield [lists[0]!];
    yield [lists[1]!];
  });

  const iterator = buildLister(2).list()[Symbol.asyncIterator]();

  expect((await iterator.next()).value).toEqual([lists[0]]);
  expect((await iterator.next()).value).toEqual([lists[1]]);
  expect((await iterator.next()).done).toEqual(true);
});

it("lists a list hitting a limit", async () => {
  const lists = [
    { ...defaultList, id: "1", name: "foo" },
    { ...defaultList, id: "2", name: "bar" },
  ];

  authenticationController.isSignedIn.mockResolvedValue(true);
  wordListRepository.list.mockImplementation(async function* () {
    yield lists;
  });

  const iterator = buildLister(1).list()[Symbol.asyncIterator]();

  expect((await iterator.next()).value).toEqual([lists[0]]);
  expect((await iterator.next()).done).toEqual(true);
});

it("lists lists for a subscribed user", async () => {
  const lists = [
    { ...defaultList, id: "1", name: "foo" },
    { ...defaultList, id: "2", name: "bar" },
  ];

  authenticationController.isSignedIn.mockResolvedValue(true);
  currentUserRepository.find.mockResolvedValue({ subscribed: true });
  wordListRepository.list.mockImplementation(async function* () {
    yield lists;
  });

  const iterator = buildLister(1).list()[Symbol.asyncIterator]();

  expect((await iterator.next()).value).toEqual(lists);
  expect((await iterator.next()).done).toEqual(true);
});

it("throws an error if a user is not signed in", async () => {
  const iterator = buildLister(1).list()[Symbol.asyncIterator]();

  await expect(iterator.next()).rejects.toThrowError();
});
