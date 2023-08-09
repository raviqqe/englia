import { z } from "zod";
import { queryRouteHeaders } from "@/app/utility.js";
import { wordType } from "@/domain/validation.js";
import { rpcServer } from "@/main/edge.js";

export const runtime = "edge";

export const GET = rpcServer.queryStream(
  z.object({
    description: z.optional(z.string()),
    partOfSpeech: z.optional(z.string()),
    word: wordType,
  }),
  z.string(),
  async function* ({
    description,
    partOfSpeech,
    word,
  }: {
    description?: string;
    partOfSpeech?: string;
    word: string;
  }): AsyncIterable<string> {
    // TODO Make this a static import.
    const { exampleLister } = await import("@/main/edge.js");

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
