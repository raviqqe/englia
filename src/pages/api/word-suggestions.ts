import type { NextApiRequest, NextApiResponse } from "next";
import index from "../../../data/fuse/index.json";
import words from "../../../data/fuse/words.json";
import { IWordSuggestionService } from "@/infrastructure/word-suggestion-service";
import { FuseWordSuggestionService } from "@/infrastructure/fuse-word-suggestion-service";

const wordSuggestionService: IWordSuggestionService =
  new FuseWordSuggestionService(words, index);

// TODO Validate requests with Zod.
export default async (
  request: NextApiRequest,
  response: NextApiResponse<string[]>
): Promise<void> => {
  const { input = "" } = request.body as { input?: string };

  response.json(await wordSuggestionService.suggest(input));
};
