import { expect, it } from "vitest";
import { ObjectStorageStreamCache } from "./object-storage-stream-cache.js";
import { buildCache } from "./test/cache.js";
import { objectStorage } from "./test/object-storage.js";

const cache = buildCache<string>();
const streamCache = new ObjectStorageStreamCache(cache, objectStorage);

it("gets a key", async () => {
  cache.get.mockResolvedValue("id");
  objectStorage.get.mockResolvedValue(new ReadableStream());

  expect(await streamCache.get("foo")).toEqual(expect.any(ReadableStream));

  expect(cache.get).toHaveBeenCalledWith("foo");
  expect(objectStorage.get).toHaveBeenCalledWith("id");
});

it("sets a key", async () => {
  objectStorage.set.mockResolvedValue("id");

  await streamCache.set("foo", new ReadableStream());

  expect(cache.set).toHaveBeenCalledWith("foo", "id");
  expect(objectStorage.set).toHaveBeenCalledWith(expect.any(ReadableStream));
});

it("deletes a key", async () => {
  cache.get.mockResolvedValue("id");

  await streamCache.delete("foo");

  expect(cache.delete).toHaveBeenCalledWith("foo");
  expect(objectStorage.delete).toHaveBeenCalledWith("id");
});
