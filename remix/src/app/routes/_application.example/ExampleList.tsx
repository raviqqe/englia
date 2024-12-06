import { type JSX, useMemo } from "react";
import { AiExampleList } from "~/app/components/AiExampleList.js";
import { useAutomaticAsyncIterable } from "~/app/hooks/async-iterable.js";
import { useAsyncMemo } from "~/app/hooks/async-memo.js";
import { clientApiClient } from "~/main/client/client-api-client.js";

interface Props {
  description?: string;
  partOfSpeech?: string;
  word: string;
}

export const ExampleList = ({
  description,
  partOfSpeech,
  word,
}: Props): JSX.Element => {
  const variants = useAsyncMemo(
    () => clientApiClient.listWordVariants(word),
    [word],
  );
  const iterable = useMemo(
    () => clientApiClient.listExamples(word, { description, partOfSpeech }),
    [word, partOfSpeech, description],
  );
  const { value } = useAutomaticAsyncIterable(iterable);

  return (
    <AiExampleList
      list={value?.join("") ?? ""}
      words={[word, ...(variants ?? [])]}
    />
  );
};
