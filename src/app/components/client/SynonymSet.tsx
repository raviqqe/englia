import { useMemo } from "react";
import { Loading } from "../Loading";
import { WordPillLink } from "../WordPillLink";
import { WordPillSet } from "../WordPillSet";
import { internalApiClient } from "@/main/client";
import { useAutomaticAsyncIterable, useSettings } from "@/app/hooks";
import { SignInRequiredMessage } from "../SignInRequiredMessage";
import { Message } from "../Message";

interface Props {
  word: string;
}

export const SynonymSet = ({ word }: Props): JSX.Element => {
  const { signedIn, loading } = useSettings();
  const iterable = useMemo(() => internalApiClient.listSynonyms(word), [word]);
  const { done, value } = useAutomaticAsyncIterable(iterable);

  return loading.signedIn ? (
    <Loading />
  ) : !signedIn ? (
    <SignInRequiredMessage feature="Synonyms" />
  ) : value?.length ? (
    <WordPillSet>
      {value.map(({ word }) => (
        <WordPillLink type="synonym" word={word} />
      ))}
    </WordPillSet>
  ) : done ? (
    <Message>No synonym found for "{word}".</Message>
  ) : (
    <Loading />
  );
};
