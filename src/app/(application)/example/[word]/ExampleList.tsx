"use client";

import { cache, use, useMemo } from "react";
import { AiExampleList } from "@/app/components.js";
import { useAutomaticAsyncIterable } from "@/app/hooks.js";
import { clientApiClient } from "@/main/client.js";

const listVariants = cache(
  (word: string): Promise<string[]> => clientApiClient.listWordVariants(word)
);

interface Props {
  definition?: string;
  partOfSpeech?: string;
  word: string;
}

export const ExampleList = ({
  definition,
  partOfSpeech,
  word,
}: Props): JSX.Element => {
  const variants = use(listVariants(word));
  const iterable = useMemo(
    () => clientApiClient.generateExamples(word, { definition, partOfSpeech }),
    [word, definition, partOfSpeech]
  );
  const { value } = useAutomaticAsyncIterable(iterable);

  return (
    <AiExampleList list={value?.join("") ?? ""} words={[word, ...variants]} />
  );
};
