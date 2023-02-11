import type { NextApiRequest, NextApiResponse } from "next";
import { WordSuggester } from "@/application/word-suggester";
import { initializeWordSuggester } from "@/server";

const wordSuggester: WordSuggester = initializeWordSuggester();

// TODO Validate requests with Zod.
export default async (
  request: NextApiRequest,
  response: NextApiResponse<string[]>
): Promise<void> => {
  const { input = "" } = request.body as { input?: string };

  response.json(await wordSuggester.suggest(input));
};
