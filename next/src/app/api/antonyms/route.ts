import { queryRouteHeaders } from "@/app/utility.js";
import { validateWord } from "@dictionary/domain/validation";
import {
  type ThesaurusWord,
  normalizeText,
  validateThesaurusWord,
} from "@dictionary/domain";
import { antonymLister } from "@/main/edge/antonym-lister.js";
import { rpcServer } from "@/main/edge/rpc-server.js";

export const runtime = "nodejs";

export const GET = rpcServer.queryStream(
  validateWord,
  validateThesaurusWord,
  async function* (word: string): AsyncIterable<ThesaurusWord> {
    word = normalizeText(word);

    if (!word) {
      throw new Error("Word not defined");
    }

    yield* antonymLister.list(word);
  },
  {
    headers: queryRouteHeaders,
    path: "/api/antonyms",
  },
);
