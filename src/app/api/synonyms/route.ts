import { queryRouteHeaders } from "@/app/utility.js";
import { validateWord } from "@/domain/validation.js";
import { type Synonym, normalizeText, validateSynonym } from "@/domain.js";
import { server } from "../server.js";

export const GET = server.queryStream(
  validateWord,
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
