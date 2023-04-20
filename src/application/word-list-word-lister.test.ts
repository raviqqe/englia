import { toArray } from "@raviqqe/hidash/dist/promise";
import { it, expect } from "vitest";
import { WordListWordLister } from "./word-list-word-lister";
import {
  authenticationController,
  wordListRepository,
} from "@/infrastructure/test";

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
