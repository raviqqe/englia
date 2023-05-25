"use client";

import { Suspense, cache, use } from "react";
import { clientApiClient } from "@/main/client.js";

const suggestWords = cache((word: string) =>
  clientApiClient.suggestWords(word)
);

const Suggestions = ({ word }: { word: string }): JSX.Element => (
  <>
    {use(suggestWords(word)).map((word) => (
      <option key={word} value={word} />
    ))}
  </>
);

interface Props {
  listId: string;
  word: string;
}

export const WordSuggestionList = ({ listId, word }: Props) => (
  <datalist id={listId}>
    <Suspense>
      <Suggestions word={word} />
    </Suspense>
  </datalist>
);
