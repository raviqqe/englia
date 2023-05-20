"use client";

import { useMemo } from "react";
import { Loading } from "../Loading";
import { Message } from "../Message";
import { WordDefinitionPreviewList } from "../WordDefinitionPreviewList";
import { WordDefinitionPreview } from "./WordDefinitionPreview";
import { useAutomaticAsyncIterable } from "@/app/hooks";
import { normalizeSynonymSimilarities } from "@/domain";
import { internalApiClient } from "@/main/client";

interface Props {
  word: string;
}

export const SynonymSet = ({ word }: Props): JSX.Element => {
  const iterable = useMemo(() => internalApiClient.listSynonyms(word), [word]);
  const { done, value } = useAutomaticAsyncIterable(iterable);
  const synonyms = useMemo(
    () => value && normalizeSynonymSimilarities(value),
    [value]
  );

  return synonyms?.length ? (
    <WordDefinitionPreviewList>
      {synonyms.map(({ word, similarity }) => (
        <li key={word}>
          <WordDefinitionPreview intensity={similarity} word={word} />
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
