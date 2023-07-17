import { expect, it } from "vitest";
import { WordListUpdater } from "./word-list-updater.js";
import {
  authenticationController,
  wordListRepository,
} from "@/infrastructure/test.js";

const updater = new WordListUpdater(
  authenticationController,
  wordListRepository,
);

it("updates a list", async () => {
  authenticationController.isSignedIn.mockResolvedValue(true);

  const id = "id";
  const update = { name: "foo" };
  await updater.update(id, update);

  expect(wordListRepository.update).toHaveBeenCalledWith("id", update);
});

it("updates a list with an empty name", async () => {
  authenticationController.isSignedIn.mockResolvedValue(true);

  await expect(updater.update("id", { name: "" })).rejects.toThrowError();
});

it("updates a list without sign in", async () => {
  await expect(updater.update("", {})).rejects.toThrowError(
    "User is not signed in",
  );
});
