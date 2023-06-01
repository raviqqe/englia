import { identity } from "lodash-unified";
import { afterEach, vi } from "vitest";

vi.mock("next/font/google", async (importOriginal: () => Promise<{}>) => ({
  ...(await importOriginal()),
  Roboto_Slab: () => ({}),
  Teko: () => ({}),
}));

vi.mock("react", async (importOriginal: () => Promise<{}>) => ({
  ...(await importOriginal()),
  cache: identity,
}));

vi.mock("next/navigation.js", async (importOriginal: () => Promise<{}>) => ({
  ...(await importOriginal()),
  useParams: () => ({}),
  useSearchParams: () => new URLSearchParams(),
}));

afterEach(() => {
  vi.restoreAllMocks();
});
