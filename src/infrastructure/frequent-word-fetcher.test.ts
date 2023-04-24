import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { it, expect } from "vitest";
import { FrequentWordFetcher } from "./frequent-word-fetcher.js";
import { textHttpClient } from "./test.js";

const fetcher = new FrequentWordFetcher(textHttpClient);

for (const count of [10000, 20000]) {
  it(`fetches frequent words in ${count}.html`, async () => {
    textHttpClient.get.mockResolvedValue(
      await readFile(
        resolve(__dirname, `../../test/frequency-list/${count}.html`),
        "utf-8"
      )
    );

    expect(await fetcher.fetch()).toMatchSnapshot();
  });
}
