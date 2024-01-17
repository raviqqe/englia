import { object, optional, string } from "valibot";
import { queryRouteHeaders } from "@/app/utility.js";
import {
  descriptionType,
  partOfSpeechType,
  wordType,
} from "@/domain/validation.js";
import { exampleLister } from "@/main/edge/example-lister.js";
import { rpcServer } from "@/main/edge/rpc-server.js";

export const runtime = "experimental-edge";

export const GET = rpcServer.queryStream(
  object({
    description: optional(descriptionType),
    partOfSpeech: optional(partOfSpeechType),
    word: wordType,
  }),
  string(),
  async function* ({
    description,
    partOfSpeech,
    word,
  }: {
    description?: string;
    partOfSpeech?: string;
    word: string;
  }): AsyncIterable<string> {
    if (!word) {
      throw new Error("Word not defined");
    }

    yield* exampleLister.list(word, {
      description,
      partOfSpeech,
    });
  },
  {
    headers: queryRouteHeaders,
    path: "/api/examples",
  },
);
