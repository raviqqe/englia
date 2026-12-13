import { expect, it } from "vitest";
import { buildCloudflareBindings } from "../test/cloudflare-bindings.js";
import { CloudflareBinder } from "./cloudflare-binder.js";

it("isolates bindings across concurrent requests", async () => {
  await Promise.all(
    [buildCloudflareBindings(), buildCloudflareBindings()].map((bindings) =>
      new CloudflareBinder(bindings).run(async () => {
        await Promise.resolve();

        expect(CloudflareBinder.kv).toBe(bindings.kv);
        expect(CloudflareBinder.r2).toBe(bindings.r2);
      }),
    ),
  );
});

it("rejects access outside a request", () => {
  expect(() => CloudflareBinder.kv).toThrow(
    "Cloudflare bindings not initialized",
  );
  expect(() => CloudflareBinder.r2).toThrow(
    "Cloudflare bindings not initialized",
  );
});
