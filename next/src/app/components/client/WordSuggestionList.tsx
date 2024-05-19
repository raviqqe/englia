"use client";

import { Suspense, cache } from "react";
import { useAsyncMemo } from "@/app/hooks/async-memo.js";
import { clientApiClient } from "@/main/client/client-api-client.js";

const suggestWords = cache((word: string) =>
  clientApiClient.suggestWords(word),
);

const Words = ({ word }: { word: string }): JSX.Element => (
  <>
    {(useAsyncMemo(() => suggestWords(word), [word]) ?? []).map((word) => (
      <option key={word} value={word} />
    ))}
  </>
);

interface Props {
  listId: string;
  word: string;
}

export const WordSuggestionList = ({ listId, word }: Props): JSX.Element => (
  <datalist id={listId}>
    <Suspense>
      <Words word={word} />
    </Suspense>
  </datalist>
);
