"use client";

import { Suspense, cache, use, useEffect, useMemo } from "react";
import { useExampleForm } from "./hooks/example.jsx";
import { Select } from "@/app/components.js";
import { clientApiClient } from "@/main/client.js";

const listDescriptions = cache((word: string, partOfSpeech?: string) =>
  clientApiClient.listDescriptions(word, { partOfSpeech })
);

const Input = ({ id }: { id: string }): JSX.Element => {
  const { description, partOfSpeech, word, setDescription } = useExampleForm();
  let descriptions = use(listDescriptions(word, partOfSpeech));
  descriptions = useMemo(
    () => (partOfSpeech ? descriptions : []),
    [partOfSpeech]
  );

  useEffect(() => {
    if (!descriptions.includes(description) && descriptions[0]) {
      setDescription(descriptions[0]);
    }
  }, [descriptions, description, setDescription]);

  return (
    <Select
      disabled={!descriptions.length}
      id={id}
      onChange={setDescription}
      value={description}
    >
      {descriptions.map((description) => (
        <option key={description} value={description}>
          {description}
        </option>
      ))}
    </Select>
  );
};

interface Props {
  id: string;
}

export const DescriptionInput = ({ id }: Props): JSX.Element => (
  <Suspense fallback={<Select disabled id={id} />}>
    <Input id={id} />
  </Suspense>
);
