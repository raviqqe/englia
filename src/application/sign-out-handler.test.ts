import { it, expect, beforeEach } from "vitest";
import { SignOutHandler } from "./sign-out-handler.js";
import { MemoryCache } from "@/infrastructure/memory-cache.js";
import { authenticationController } from "@/infrastructure/test.js";

const cache = new MemoryCache<number>();
const handler = new SignOutHandler(authenticationController, [cache]);

beforeEach(async () => {
  await cache.clear();
});

it("clears caches", async () => {
  await cache.set("foo", 42);

  await handler.signOut();

  expect(await cache.get("foo")).toBe(null);
});
