import configuration from "@dictionary/application/configuration";
import { normalizeThesaurusWordProbabilities } from "@dictionary/domain";
import { type JSX, useMemo } from "react";
import { Message } from "../Message.js";
import { WordDefinitionPreviewList } from "../WordDefinitionPreviewList.js";
import { WordDefinitionPreview } from "./WordDefinitionPreview.js";
import { useAutomaticAsyncIterable } from "~/app/hooks/async-iterable.js";
import utilityStyles from "~/app/utility.module.css";
import { clientApiClient } from "~/main/client/client-api-client.js";

interface Props {
  antonyms: boolean;
  word: string;
}

export const ThesaurusWordSet = ({ antonyms, word }: Props): JSX.Element => {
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
    <Message>
      No {antonyms ? "antonym" : "synonym"} is found for "{word}".
    </Message>
  ) : (
    <WordDefinitionPreviewList>
      {(words ?? []).map(({ word }) => (
        <li key={word}>
          <WordDefinitionPreview word={word} />
        </li>
      ))}
      {!done && (
        <WordDefinitionPreview
          className={utilityStyles.loading}
          word={configuration.loaderWord}
        />
      )}
    </WordDefinitionPreviewList>
  );
};
