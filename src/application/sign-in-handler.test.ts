import { it, expect, beforeEach } from "vitest";
import { SignInHandler } from "./sign-in-handler.js";
import { AuthenticationProvider } from "@/domain.js";
import { MemoryCache } from "@/infrastructure/memory-cache.js";
import { authenticationController } from "@/infrastructure/test.js";

const cache = new MemoryCache<number>();
const handler = new SignInHandler(authenticationController, [cache]);

beforeEach(async () => {
  await cache.clear();
});

it("clears caches", async () => {
  await cache.set("foo", 42);

  await handler.signIn(AuthenticationProvider.Apple);

  expect(await cache.get("foo")).toBe(null);
});
