"use client";

import { cache, use } from "react";
import { clientApiClient } from "@/main/client.js";

const suggestWords = cache((word: string) =>
  clientApiClient.suggestWords(word)
);

export const useWordSuggestion = (word: string): string[] =>
  use(suggestWords(word));
