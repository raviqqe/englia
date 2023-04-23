import { expect, it } from "vitest";
import { WordListCreator } from "./word-list-creator";
import {
  authenticationController,
  currentUserRepository,
  wordListRepository,
} from "@/infrastructure/test";

const creator = new WordListCreator(
  authenticationController,
  wordListRepository
);

it("creates a list", async () => {
  authenticationController.isSignedIn.mockResolvedValue(true);

  const name = "foo";
  await creator.create(name);

  expect(wordListRepository.create).toHaveBeenCalledWith(
    expect.objectContaining({ name })
  );
});

it("creates lists more than a limit", async () => {
  authenticationController.isSignedIn.mockResolvedValue(true);

  await expect(creator.create("foo")).rejects.toThrowError();
});

it("creates lists more than a limit with subscription", async () => {
  authenticationController.isSignedIn.mockResolvedValue(true);
  currentUserRepository.find.mockResolvedValue({ subscribed: true });

  const name = "foo";

  await creator.create(name);

  expect(wordListRepository.create).toHaveBeenCalledWith(
    expect.objectContaining({ name })
  );
});

it("creates a list without sign in", async () => {
  await expect(creator.create("foo")).rejects.toThrowError(
    "User is not signed in"
  );
});
