"use client";

import { useMemo } from "react";
import { Loading } from "../Loading";
import { Message } from "../Message";
import { SignInRequiredMessage } from "../SignInRequiredMessage";
import { useAutomaticAsyncIterable, useSettings } from "@/app/hooks";
import { internalApiClient } from "@/main/client";
import { WordDefinitionPreview } from "./WordDefinitionPreview";
import { WordDefinitionPreviewList } from "../WordDefinitionPreviewList";

interface Props {
  word: string;
}

export const SynonymSet = ({ word }: Props): JSX.Element => {
  const { signedIn, loading } = useSettings();
  const iterable = useMemo(
    () => (signedIn ? internalApiClient.listSynonyms(word) : undefined),
    [word, signedIn]
  );
  const { done, value } = useAutomaticAsyncIterable(iterable);

  return loading.signedIn ? (
    <Loading />
  ) : !signedIn ? (
    <SignInRequiredMessage feature="Synonyms" />
  ) : value?.length ? (
    <WordDefinitionPreviewList>
      {value.map(({ word }) => (
        <li key={word}>
          <WordDefinitionPreview key={word} word={word} />
        </li>
      ))}
      {!done && <Loading />}
    </WordDefinitionPreviewList>
  ) : done ? (
    <Message>No synonym found for "{word}".</Message>
  ) : (
    <Loading />
  );
};
