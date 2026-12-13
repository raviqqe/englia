import { type Mocked, vi } from "vitest";
import type { KvNamespace } from "../cloudflare/kv-namespace.js";
import type { R2Bucket } from "../cloudflare/r2-bucket.js";

export const buildCloudflareBindings = (): {
  kv: Mocked<KvNamespace>;
  r2: Mocked<R2Bucket>;
} => ({
  kv: {
    delete: vi.fn<KvNamespace["delete"]>(),
    get: vi.fn<KvNamespace["get"]>(),
    put: vi.fn<KvNamespace["put"]>(),
  },
  r2: {
    delete: vi.fn<R2Bucket["delete"]>(),
    get: vi.fn<R2Bucket["get"]>(),
    put: vi.fn<R2Bucket["put"]>(),
  },
});
