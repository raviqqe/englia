"use client";

import { useMemo } from "react";
import { Loading } from "../Loading.jsx";
import { Message } from "../Message.jsx";
import { WordDefinitionPreviewList } from "../WordDefinitionPreviewList.jsx";
import { WordDefinitionPreview } from "./WordDefinitionPreview.jsx";
import { useAutomaticAsyncIterable } from "@/app/hooks.js";
import { normalizeThesaurusWordProbabilities } from "@/domain.js";
import { clientApiClient } from "@/main/client/client-api-client.js";

interface Props {
  word: string;
  antonyms: boolean;
}

export const SynonymSet = ({ word, antonyms }: Props): JSX.Element => {
  const iterable = useMemo(
    () =>
      antonyms
        ? clientApiClient.listAntonyms(word)
        : clientApiClient.listSynonyms(word),
    [word, antonyms],
  );
  const { done, error, value } = useAutomaticAsyncIterable(iterable);
  const synonyms = useMemo(
    () => value && normalizeThesaurusWordProbabilities(value),
    [value],
  );

  return error ? (
    <Message>
      We couldn't find any synonyms for "{word}". Our AI is trying to be more
      intelligent...
    </Message>
  ) : synonyms?.length ? (
    <WordDefinitionPreviewList>
      {synonyms.map(({ word, probability }) => (
        <li key={word}>
          <WordDefinitionPreview
            intensity={probability}
            word={word}
            synonymLinkDisabled={antonyms}
            antonymLinkDisabled={!antonyms}
          />
        </li>
      ))}
      {!done && <Loading />}
    </WordDefinitionPreviewList>
  ) : done ? (
    <Message>No synonym is found for "{word}".</Message>
  ) : (
    <Loading />
  );
};
