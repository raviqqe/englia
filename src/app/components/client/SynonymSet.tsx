"use client";

import { useMemo } from "react";
import { Loading } from "../Loading";
import { Message } from "../Message";
import { WordDefinitionPreviewList } from "../WordDefinitionPreviewList";
import { WordDefinitionPreview } from "./WordDefinitionPreview";
import { useAutomaticAsyncIterable, useSettings } from "@/app/hooks";
import { internalApiClient } from "@/main/client";

interface Props {
  word: string;
}

export const SynonymSet = ({ word }: Props): JSX.Element => {
  const { loading } = useSettings();
  const iterable = useMemo(() => internalApiClient.listSynonyms(word), [word]);
  const { done, value } = useAutomaticAsyncIterable(iterable);

  return loading.signedIn ? (
    <Loading />
  ) : value?.length ? (
    <WordDefinitionPreviewList>
      {value.map(({ word }) => (
        <li key={word}>
          <WordDefinitionPreview word={word} />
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
