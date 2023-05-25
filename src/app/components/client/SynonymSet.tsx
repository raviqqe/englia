"use client";

import { useMemo } from "react";
import { Loading } from "../Loading.js";
import { Message } from "../Message.js";
import { WordDefinitionPreviewList } from "../WordDefinitionPreviewList.js";
import { WordDefinitionPreview } from "./WordDefinitionPreview.js";
import { useAutomaticAsyncIterable } from "@/app/hooks.js";
import { normalizeSynonymSimilarities } from "@/domain.js";
import { clientApiClient } from "@/main/client.js";

interface Props {
  word: string;
}

export const SynonymSet = ({ word }: Props): JSX.Element => {
  const iterable = useMemo(() => clientApiClient.listSynonyms(word), [word]);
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
