import { it, expect } from "vitest";
import { groupSavedWords } from "./saved-word";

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
  const word = { word: "foo", time: new Date() };

  expect(groupSavedWords([word], [])).toEqual([[word]]);
});

it("groups a word with a time", () => {
  const word = { word: "foo", time: new Date() };

  expect(groupSavedWords([word], [word.time])).toEqual([[word], []]);
});

it("groups words with a time", () => {
  const words = [
    {
      word: "foo",
      time: new Date(0),
    },
    {
      word: "bar",
      time: new Date(1),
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
      word: "foo",
      time: new Date(0),
    },
    {
      word: "bar",
      time: new Date(1),
    },
  ];

  expect(
    groupSavedWords(
      words,
      words.map((word) => word.time)
    )
  ).toEqual([[words[0]], [words[1]], []]);
});
