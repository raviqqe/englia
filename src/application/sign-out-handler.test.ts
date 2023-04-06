import { it, expect, beforeEach } from "vitest";
import { MemoryCache } from "@/infrastructure/memory-cache";
import { authenticationController } from "@/infrastructure/test";
import { SignOutHandler } from "./sign-out-handler";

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
