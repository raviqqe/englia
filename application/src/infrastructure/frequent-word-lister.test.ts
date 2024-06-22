import { readFile } from "node:fs/promises";
import { textHttpClient } from "@dictionary/http/test";
import { it, expect } from "vitest";
import { FrequentWordLister } from "./frequent-word-lister.js";

const lister = new FrequentWordLister(textHttpClient);

for (const count of [10000, 20000]) {
  it(`fetches frequent words in ${count}.html`, async () => {
    textHttpClient.fetch.mockResolvedValue(
      await readFile(`test/wiktionary/frequency-list/${count}.html`, "utf-8"),
    );

    expect(await lister.list()).toMatchSnapshot();
  });
}
