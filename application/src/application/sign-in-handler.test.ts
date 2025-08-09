import { expect, it } from "vitest";
import {
  authenticationController,
  cachedRepository,
} from "~/infrastructure/test.js";
import { SignInHandler } from "./sign-in-handler.js";

const handler = new SignInHandler(authenticationController, [cachedRepository]);

it("clears caches", async () => {
  await handler.signIn("apple");

  expect(cachedRepository.clearCache).toHaveBeenCalled();
});
