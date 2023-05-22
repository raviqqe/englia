import { queryRouteHeaders } from "@/app/utilities";
import { queryStream } from "onerpc";
import { z } from "zod";

export const GET = queryStream(
  z.object({
    context: z.optional(z.string()),
    definition: z.optional(z.string()),
    word: z.string(),
  }),
  z.object({}),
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
      "@/main/server"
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
    path: "/api/examples",
    headers: queryRouteHeaders,
  }
);
