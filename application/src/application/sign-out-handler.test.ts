import { expect, it } from "vitest";
import {
  authenticationController,
  cachedRepository,
} from "~/infrastructure/test.js";
import { SignOutHandler } from "./sign-out-handler.js";

const handler = new SignOutHandler(authenticationController, [
  cachedRepository,
]);

it("clears caches", async () => {
  await handler.signOut();

  expect(cachedRepository.clearCache).toHaveBeenCalled();
});
