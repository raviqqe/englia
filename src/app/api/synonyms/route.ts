import { queryStream } from "onerpc";
import { queryRouteHeaders } from "@/app/utilities.js";
import { type Synonym, normalizeText, validateSynonym } from "@/domain.js";
import { wordType } from "@/infrastructure/validation.js";

export const GET = queryStream(
  wordType,
  validateSynonym,
  async function* (word: string): AsyncIterable<Synonym> {
    // TODO Make this a static import.
    const { synonymLister } = await import("@/main/server.js");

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
