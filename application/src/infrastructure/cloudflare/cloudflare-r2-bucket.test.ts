import { collectUint8Array, toStream } from "@raviqqe/loscore/async";
import { expect, it } from "vitest";
import { BucketCache } from "../bucket-cache.js";
import { BucketStreamCache } from "../bucket-stream-cache.js";
import type { ByteStream } from "../byte-stream.js";
import { buildCloudflareBindings } from "../test/cloudflare-bindings.js";
import { CloudflareBinder } from "./cloudflare-binder.js";
import { CloudflareR2Bucket } from "./cloudflare-r2-bucket.js";

const bindings = buildCloudflareBindings();
const binder = new CloudflareBinder(bindings);
const bucket = new CloudflareR2Bucket(["foo", "v1"]);
const cache = new BucketCache<string[] | null>(bucket);
const streamCache = new BucketStreamCache(bucket);

const buildStream = (...chunks: string[]): ByteStream =>
  toStream(
    (async function* () {
      for (const chunk of chunks) {
        yield new TextEncoder().encode(chunk);
      }
    })(),
  );

it("reads an object with a URL in its key", async () => {
  bindings.r2.get.mockResolvedValue({ body: buildStream('["bar"]') });

  expect(
    await binder.run(() => cache.get("https://foo.com/?bar=a%20b")),
  ).toEqual(["bar"]);
  expect(bindings.r2.get).toHaveBeenCalledWith(
    "foo/v1/https://foo.com/?bar=a%20b",
  );
});

it("reads a cached null", async () => {
  bindings.r2.get.mockResolvedValue({ body: buildStream("null") });

  expect(await binder.run(() => cache.get("bar"))).toBeNull();
});

it("returns undefined for a missing object", async () => {
  bindings.r2.get.mockResolvedValue(null);

  expect(await binder.run(() => cache.get("bar"))).toBeUndefined();
});

it("writes a JSON object", async () => {
  await binder.run(() => cache.set("bar", ["baz"]));

  expect(bindings.r2.put).toHaveBeenCalledWith(
    "foo/v1/bar",
    new TextEncoder().encode('["baz"]'),
  );
});

it("stores all chunks on a stream cache miss", async () => {
  bindings.r2.get.mockResolvedValue(null);

  const value = await collectUint8Array(
    await binder.run(() =>
      streamCache.getOrSet("bar", async () => buildStream("foo", "bar")),
    ),
  );

  expect(new TextDecoder().decode(value)).toBe("foobar");
  expect(bindings.r2.put).toHaveBeenCalledWith("foo/v1/bar", value);
});

it("deletes an object", async () => {
  await binder.run(() => streamCache.delete("bar"));

  expect(bindings.r2.delete).toHaveBeenCalledWith("foo/v1/bar");
});

it("propagates a failed read", async () => {
  bindings.r2.get.mockRejectedValue(new Error("Failed to read"));

  await expect(binder.run(() => cache.get("bar"))).rejects.toThrow(
    "Failed to read",
  );
});
