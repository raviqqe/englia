import { it, expect, beforeEach } from "vitest";
import { MemoryCache } from "@/infrastructure/memory-cache";
import { authenticationController, wordSuggester } from "@/infrastructure/test";
import { SignInHandler } from "./sign-in-handler";

const cache = new MemoryCache<string[]>();
const handler = new SignInHandler(authenticationController, [cache]);

beforeEach(() => {
  cache.clear();
});

it("signs in", async () => {
  wordSuggester.suggest.mockResolvedValue(["app", "apples"]);

  expect(await finder.find("apple")).toEqual(["apples", "app"]);
});
