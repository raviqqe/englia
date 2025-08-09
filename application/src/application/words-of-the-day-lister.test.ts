import { getToday, getYesterday } from "@dictionary/domain";
import { sleep } from "@raviqqe/loscore/async";
import { expect, it } from "vitest";
import { WordsOfTheDayLister } from "./words-of-the-day-lister.js";
import {
  buildCache,
  errorReporter,
  wordsOfTheDayService,
} from "~/infrastructure/test.js";

const cache = buildCache<string[]>();
const finder = new WordsOfTheDayLister(
  wordsOfTheDayService,
  cache,
  errorReporter,
);

it("finds words of the day from service", async () => {
  wordsOfTheDayService.fetch.mockResolvedValue(["foo"]);

  expect(await finder.list()).toEqual(["foo"]);
});

it("finds words of the day from cache on today", async () => {
  cache.get.mockImplementation(async (key) =>
    key === getToday().toISOString() ? ["foo"] : undefined,
  );

  expect(await finder.list()).toEqual(["foo"]);
});

it("finds words of the day from cache on yesterday", async () => {
  cache.get.mockImplementation(async (key) =>
    key === getYesterday().toISOString() ? ["foo"] : undefined,
  );

  expect(await finder.list()).toEqual(["foo"]);
});

it("updates a cache", async () => {
  await finder.list();

  await sleep(1);

  expect(cache.set).toHaveBeenCalledWith(getToday().toISOString(), []);
});
