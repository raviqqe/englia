"use client";

import * as configuration from "@dictionary/application/configuration";
import { normalizeThesaurusWordProbabilities } from "@dictionary/domain";
import { useMemo } from "react";
import { Message } from "../Message.jsx";
import { WordDefinitionPreviewList } from "../WordDefinitionPreviewList.jsx";
import { WordDefinitionPreview } from "./WordDefinitionPreview.jsx";
import { useAutomaticAsyncIterable } from "@/app/hooks/async-iterable.js";
import systemStyles from "@/app/system.module.css";
import { clientApiClient } from "@/main/client/client-api-client.js";

interface Props {
  word: string;
  antonyms: boolean;
}

export const ThesaurusWordSet = ({ word, antonyms }: Props): JSX.Element => {
  const iterable = useMemo(
    () =>
      antonyms
        ? clientApiClient.listAntonyms(word)
        : clientApiClient.listSynonyms(word),
    [word, antonyms],
  );
  const { done, error, value } = useAutomaticAsyncIterable(iterable);
  const words = useMemo(
    () => value && normalizeThesaurusWordProbabilities(value),
    [value],
  );

  return error ? (
    <Message>
      We couldn't find any {antonyms ? "antonyms" : "synonyms"} for "{word}".
      Our AI is trying to be more intelligent...
    </Message>
  ) : done && !words?.length ? (
    <Message>No synonym is found for "{word}".</Message>
  ) : (
    <WordDefinitionPreviewList>
      {(words ?? []).map(({ word }) => (
        <li key={word}>
          <WordDefinitionPreview word={word} />
        </li>
      ))}
      {!done && (
        <WordDefinitionPreview
          className={systemStyles.loading}
          word={configuration.loaderWord}
        />
      )}
    </WordDefinitionPreviewList>
  );
};
