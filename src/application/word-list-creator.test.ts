import { expect, it } from "vitest";
import { SubscriptionChecker } from "./subscription-checker";
import { WordListCreator } from "./word-list-creator";
import {
  authenticationController,
  currentUserRepository,
  wordListRepository,
} from "@/infrastructure/test";

const buildCreator = (limit: number) =>
  new WordListCreator(
    authenticationController,
    new SubscriptionChecker(authenticationController, currentUserRepository),
    wordListRepository,
    limit
  );

it("creates a list", async () => {
  authenticationController.isSignedIn.mockResolvedValue(true);

  const input = { name: "foo" };
  await buildCreator(1).create(input);

  expect(wordListRepository.create).toHaveBeenCalledWith(input);
});

it("creates lists more than a limit", async () => {
  authenticationController.isSignedIn.mockResolvedValue(true);

  await expect(buildCreator(0).create({ name: "foo" })).rejects.toThrowError();
});

it("creates lists more than a limit with subscription", async () => {
  authenticationController.isSignedIn.mockResolvedValue(true);
  currentUserRepository.find.mockResolvedValue({ subscribed: true });

  const input = { name: "foo" };

  await buildCreator(0).create(input);

  expect(wordListRepository.create).toHaveBeenCalledWith(input);
});

it("creates a list without sign in", async () => {
  await expect(buildCreator(1).create({ name: "foo" })).rejects.toThrowError(
    "User is not signed in"
  );
});
