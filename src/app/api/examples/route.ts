import { queryStream } from "onerpc";
import { z } from "zod";
import { queryRouteHeaders } from "@/app/utilities.js";
import { validateWord } from "@/domain/validation.js";

export const GET = queryStream(
  z.object({
    definition: z.optional(z.string()),
    partOfSpeech: z.optional(z.string()),
    word: z.custom<string>(validateWord),
  }),
  z.string(),
  async function* ({
    definition,
    partOfSpeech,
    word,
  }: {
    definition?: string;
    partOfSpeech?: string;
    word: string;
  }): AsyncIterable<string> {
    // TODO Make this a static import.
    const { exampleGenerationService } = await import("@/main/server.js");

    if (!word) {
      throw new Error("Word not defined");
    }

    yield* exampleGenerationService.generate(word, {
      definition,
      partOfSpeech,
    });
  },
  {
    headers: queryRouteHeaders,
    path: "/api/examples",
  }
);
