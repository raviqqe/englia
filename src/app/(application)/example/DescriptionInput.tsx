"use client";

import { Suspense, cache, use, useEffect } from "react";
import { useExampleForm } from "./hooks/example.jsx";
import { Select } from "@/app/components.js";
import { clientApiClient } from "@/main/client.js";

const listDescriptions = cache((word: string, partOfSpeech?: string) =>
  clientApiClient.listDescriptions(word, { partOfSpeech })
);

const Options = (): JSX.Element | null => {
  const { description, partOfSpeech, word, setDescription } = useExampleForm();
  const descriptions = use(listDescriptions(word, partOfSpeech));

  useEffect(() => {
    if (descriptions.includes(description)) {
      // Reset to the same value after options loaded.
      setDescription(description);
      return;
    }

    if (descriptions[0]) {
      setDescription(descriptions[0]);
    }
  }, [descriptions, description, setDescription]);

  return word && partOfSpeech ? (
    <>
      {descriptions.map((description) => (
        <option key={description} value={description}>
          {description}
        </option>
      ))}
    </>
  ) : null;
};

interface Props {
  id: string;
}

export const DescriptionInput = ({ id }: Props): JSX.Element => {
  const { current, description, setDescription } = useExampleForm();

  return (
    <Select id={id} onChange={setDescription} value={description}>
      <Suspense>
        <Options />
      </Suspense>
    </Select>
  );
};
