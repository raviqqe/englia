import { it, expect } from "vitest";
import { SignOutHandler } from "./sign-out-handler.js";
import {
  authenticationController,
  cachedRepository,
} from "@/infrastructure/test.js";

const handler = new SignOutHandler(authenticationController, [
  cachedRepository,
]);

it("clears caches", async () => {
  await handler.signOut();

  expect(cachedRepository.clearCache).toHaveBeenCalled();
});
