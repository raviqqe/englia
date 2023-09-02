import { queryRouteHeaders } from "@/app/utility.js";
import { validateWord } from "@/domain/validation.js";
import {
  type ThesaurusWord,
  normalizeText,
  validateThesaurusWord,
} from "@/domain.js";
import { rpcServer, thesaurusWordLister } from "@/main/edge.js";

export const runtime = "edge";

export const GET = rpcServer.queryStream(
  validateWord,
  validateThesaurusWord,
  async function* (word: string): AsyncIterable<ThesaurusWord> {
    word = normalizeText(word);

    if (!word) {
      throw new Error("Word not defined");
    }

    yield* thesaurusWordLister.list(word);
  },
  {
    headers: queryRouteHeaders,
    path: "/api/synonyms",
  },
);
