import {
  type ThesaurusWord,
  normalizeText,
  validateThesaurusWord,
} from "@dictionary/domain";
import { validateWord } from "@dictionary/domain/validation";
import { queryRouteHeaders } from "@/app/utility.js";
import { rpcServer } from "@/main/edge/rpc-server.js";
import { synonymLister } from "@/main/edge/synonym-lister.js";

export const runtime = "nodejs";

export const GET = rpcServer.queryStream(
  validateWord,
  validateThesaurusWord,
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
