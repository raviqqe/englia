import { Synonym, normalizeText } from "@/domain";
import {} from "onerpc/server.js";
import { query } from "onerpc/client.js";
import { z } from "zod";

export const GET = query(
  z.string(),
  z.string(),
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
