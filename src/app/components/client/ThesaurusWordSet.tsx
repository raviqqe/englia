"use client";

import { useMemo } from "react";
import { Message } from "../Message.jsx";
import { WordDefinitionPreviewList } from "../WordDefinitionPreviewList.jsx";
import { WordDefinitionPreview } from "./WordDefinitionPreview.jsx";
import { useAutomaticAsyncIterable } from "@/app/hooks/async-iterable.js";
import systemStyles from "@/app/system.module.scss";
import { normalizeThesaurusWordProbabilities } from "@/domain.js";
import { clientApiClient } from "@/main/client/client-api-client.js";

const Loading = ({ antonyms }: { antonyms?: boolean }) => (
  <WordDefinitionPreview
    antonymLinkDisabled={!antonyms}
    className={systemStyles.loaded}
    synonymLinkDisabled={antonyms}
    word="thesaurus"
  />
);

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
  ) : words?.length ? (
    <WordDefinitionPreviewList>
      {words.map(({ word }) => (
        <li key={word}>
          <WordDefinitionPreview
            antonymLinkDisabled={!antonyms}
            synonymLinkDisabled={antonyms}
            word={word}
          />
        </li>
      ))}
      {!done && <Loading antonyms={antonyms} />}
    </WordDefinitionPreviewList>
  ) : done ? (
    <Message>No synonym is found for "{word}".</Message>
  ) : (
    <Loading antonyms={antonyms} />
  );
};
