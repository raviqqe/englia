import { query } from "onerpc";
import { z } from "zod";
import { type WordDefinition } from "@/domain";
import { dictionaryService } from "@/main/server";

export const GET = query(
  z.string(),
  z.object({}),
  async (word): Promise<WordDefinition | null> =>
    dictionaryService.search(word),
  { path: "/api/definitions" }
);
