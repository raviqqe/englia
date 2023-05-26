"use client";

import { Suspense, cache, use } from "react";
import { clientApiClient } from "@/main/client.js";
import { ErrorBoundary } from "@sentry/nextjs";

const suggestWords = cache((word: string) =>
  clientApiClient.suggestWords(word)
);

const Words = ({ word }: { word: string }): JSX.Element => (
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

export const WordSuggestionList = ({ listId, word }: Props): JSX.Element => (
  <datalist id={listId}>
    <ErrorBoundary>
      <Suspense>
        <Words word={word} />
      </Suspense>
    </ErrorBoundary>
  </datalist>
);
