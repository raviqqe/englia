import { queryStream } from "onerpc";
import { z } from "zod";
import { queryRouteHeaders } from "@/app/utilities";
import { type Synonym, normalizeText, validateSynonym } from "@/domain";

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
  },
  {
    headers: queryRouteHeaders,
    path: "/api/synonyms",
  }
);
