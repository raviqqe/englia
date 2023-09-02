import { queryRouteHeaders } from "@/app/utility.js";
import { validateWord } from "@/domain/validation.js";
import {
  type ThesaurusWord,
  normalizeText,
  validateSynonym,
} from "@/domain.js";
import { rpcServer, synonymLister } from "@/main/edge.js";

export const runtime = "edge";

export const GET = rpcServer.queryStream(
  validateWord,
  validateSynonym,
  async function* (word: string): AsyncIterable<ThesaurusWord> {
    word = normalizeText(word);

    if (!word) {
      throw new Error("Word not defined");
    }

    yield* synonymLister.list(word);
  },
  {
    headers: queryRouteHeaders,
    path: "/api/synonyms",
  },
);
