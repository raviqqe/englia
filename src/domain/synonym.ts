import { z } from "zod";

export interface Synonym {
  word: string;
  similarity: number;
}

const synonymSchema = z.object({ similarity: z.number(), word: z.string() });

export const validateSynonym = (synonym: unknown): Synonym =>
  synonymSchema.parse(synonym);
