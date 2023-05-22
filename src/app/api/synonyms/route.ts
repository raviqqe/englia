import { Synonym, normalizeText, validateSynonym } from "@/domain";
import { queryStream } from "onerpc/main.js";
import { z } from "zod";

export const GET = queryStream(
  z.string(),
  validateSynonym,
  async function* (word: string): AsyncIterable<Synonym> {
    // TODO Make this a static import.
    const { synonymLister } = await import("@/main/server");

    word = normalizeText(word);

    if (!word) {
      throw new Error("Word not defined");
    }

    yield* synonymLister.list(word);
  }
);
