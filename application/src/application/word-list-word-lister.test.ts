import { expect, it } from "vitest";
import {
  authenticationController,
  wordListRepository,
} from "~/infrastructure/test.js";
import { WordListWordLister } from "./word-list-word-lister.js";

const lister = new WordListWordLister(
  authenticationController,
  wordListRepository,
);

it("lists words", async () => {
  authenticationController.isSignedIn.mockResolvedValue(true);

  expect(await Array.fromAsync(lister.list(""))).toEqual([]);
});

it("throws an error if a user is not signed in", async () => {
  await expect(Array.fromAsync(lister.list(""))).rejects.toThrowError(
    "User is not signed in",
  );
});
