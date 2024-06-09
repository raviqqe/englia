import { it, expect } from "vitest";
import { SignInHandler } from "./sign-in-handler.js";
import { AuthenticationProvider } from "@dictionary/domain";
import {
  authenticationController,
  cachedRepository,
} from "@/infrastructure/test.js";

const handler = new SignInHandler(authenticationController, [cachedRepository]);

it("clears caches", async () => {
  await handler.signIn(AuthenticationProvider.Apple);

  expect(cachedRepository.clearCache).toHaveBeenCalled();
});
