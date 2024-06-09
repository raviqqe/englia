import { it, expect } from "vitest";
import { groupSavedWords } from "./saved-word.js";

it("groups nothing with no time", () => {
  expect(groupSavedWords([], [])).toEqual([[]]);
});

it("groups nothing with a time", () => {
  expect(groupSavedWords([], [new Date()])).toEqual([[], []]);
});

it("groups nothing with times", () => {
  expect(groupSavedWords([], [new Date(), new Date()])).toEqual([[], [], []]);
});

it("groups a word with no time", () => {
  const word = { time: new Date(), word: "foo" };

  expect(groupSavedWords([word], [])).toEqual([[word]]);
});

it("groups a word with a time", () => {
  const word = { time: new Date(), word: "foo" };

  expect(groupSavedWords([word], [word.time])).toEqual([[word], []]);
});

it("groups words with a time", () => {
  const words = [
    {
      time: new Date(1),
      word: "foo",
    },
    {
      time: new Date(0),
      word: "bar",
    },
  ];

  expect(groupSavedWords(words, [words[0]!.time])).toEqual([
    [words[0]],
    [words[1]],
  ]);
});

it("groups words with times", () => {
  const words = [
    {
      time: new Date(1),
      word: "foo",
    },
    {
      time: new Date(0),
      word: "bar",
    },
  ];

  expect(
    groupSavedWords(
      words,
      words.map((word) => word.time),
    ),
  ).toEqual([[words[0]], [words[1]], []]);
});
