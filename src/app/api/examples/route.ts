import { queryStream } from "onerpc";
import { z } from "zod";
import { queryRouteHeaders } from "@/app/utilities.js";
import { validateWord } from "@/domain/validation.js";

export const GET = queryStream(
  z.object({
    context: z.optional(z.string()),
    definition: z.optional(z.string()),
    word: z.custom<string>(validateWord),
  }),
  z.string(),
  async function* (
    {
      context,
      definition,
      word,
    }: {
      context?: string;
      definition?: string;
      word: string;
    },
    { headers }: Request
  ): AsyncIterable<string> {
    // TODO Make this a static import.
    const { exampleGenerationService, httpRequestAuthorizer } = await import(
      "@/main/server.js"
    );

    await httpRequestAuthorizer.authorize(headers.get("authorization"));

    if (!word) {
      throw new Error("Word not defined");
    }

    yield* exampleGenerationService.generate(word, {
      context: context ?? "",
      definition: definition ?? "",
    });
  },
  {
    headers: queryRouteHeaders,
    path: "/api/examples",
  }
);
