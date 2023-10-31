"use client";

import { cache, use, useMemo } from "react";
import { AiExampleList } from "@/app/components/AiExampleList.jsx";
import { useAutomaticAsyncIterable } from "@/app/hooks/async-iterable.js";
import { clientApiClient } from "@/main/client/client-api-client.js";

const listVariants = cache(
  (word: string): Promise<string[]> => clientApiClient.listWordVariants(word),
);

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
  const variants = use(listVariants(word));
  const iterable = useMemo(
    () => clientApiClient.listExamples(word, { description, partOfSpeech }),
    [word, partOfSpeech, description],
  );
  const { value } = useAutomaticAsyncIterable(iterable);

  return (
    <AiExampleList list={value?.join("") ?? ""} words={[word, ...variants]} />
  );
};
