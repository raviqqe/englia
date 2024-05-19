import { expect, it } from "vitest";
import { WordListFinder } from "./word-list-finder.js";
import {
  authenticationController,
  wordListRepository,
} from "@/infrastructure/test.js";

const list = { id: "1", name: "foo", time: new Date() };
const finder = new WordListFinder(authenticationController, wordListRepository);

it("finds a list", async () => {
  authenticationController.isSignedIn.mockResolvedValue(true);
  wordListRepository.find.mockResolvedValue(list);

  expect(await finder.find("1")).toEqual(list);
});

it("throws an error if a user is not signed in", async () => {
  await expect(finder.find("")).rejects.toThrowError("User is not signed in");
});
