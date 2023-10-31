"use client";

import { Suspense, cache, use, useEffect } from "react";
import { useExampleForm } from "./hooks/example.jsx";
import { Select } from "@/app/components/Select.jsx";
import { clientApiClient } from "@/main/client/client-api-client.js";

const listDescriptions = cache(
  async (word: string, partOfSpeech: string): Promise<string[]> =>
    word && partOfSpeech
      ? clientApiClient.listDescriptions(word, { partOfSpeech })
      : [],
);

const Input = ({ id }: { id: string }): JSX.Element => {
  const { description, partOfSpeech, word, setDescription } = useExampleForm();
  const descriptions = use(listDescriptions(word, partOfSpeech));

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
