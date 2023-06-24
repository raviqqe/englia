"use client";

import { ErrorBoundary } from "@sentry/nextjs";
import { Suspense, cache, use, useState } from "react";
import { clientApiClient } from "@/main/client.js";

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

export const WordSuggestionList = ({ listId, word }: Props): JSX.Element => {
  useState(null);

  return (
    <datalist id={listId}>
      {/* TODO Remove this error boundary when React's Not an Implemented error is fixed. */}
      <ErrorBoundary>
        <Suspense>
          <Words word={word} />
        </Suspense>
      </ErrorBoundary>
    </datalist>
  );
};
