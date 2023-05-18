import { toArray } from "@raviqqe/hidash/promise.js";
import { it, expect } from "vitest";
import { WordListWordLister } from "./word-list-word-lister.js";
import {
  authenticationController,
  wordListRepository,
} from "@/infrastructure/test.js";

const lister = new WordListWordLister(
  authenticationController,
  wordListRepository
);

it("lists words", async () => {
  authenticationController.isSignedIn.mockResolvedValue(true);

  expect(await toArray(lister.list(""))).toEqual([]);
});

it("throws an error if a user is not signed in", async () => {
  await expect(toArray(lister.list(""))).rejects.toThrowError(
    "User is not signed in"
  );
});
