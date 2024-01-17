import { queryRouteHeaders } from "@/app/utility.js";
import { validateWord } from "@/domain/validation.js";
import {
  type ThesaurusWord,
  normalizeText,
  validateThesaurusWord,
} from "@/domain.js";
import { antonymLister } from "@/main/edge/antonym-lister.js";
import { rpcServer } from "@/main/edge/rpc-server.js";

export const runtime = "experimental-edge";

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
