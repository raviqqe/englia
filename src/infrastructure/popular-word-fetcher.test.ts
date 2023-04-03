import { it, expect } from "vitest";
import { PopularWordFetcher } from "./popular-word-fetcher";
import { textHttpClient } from "./test";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

const fetcher = new PopularWordFetcher(textHttpClient);

for (const count of [10000, 20000]) {
  it(`fetches popular words in ${count}.html`, async () => {
    textHttpClient.get.mockResolvedValue(
      await readFile(
        resolve(__dirname, `../../test/frequency-list/${count}.html`),
        "utf-8"
      )
    );

    expect(await fetcher.fetch()).toMatchSnapshot();
  });
}
