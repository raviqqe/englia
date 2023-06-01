"use client";

import { Suspense, cache, use, useEffect, useState } from "react";
import { useExampleForm } from "./hooks/example.jsx";
import { Select } from "@/app/components.js";
import { clientApiClient } from "@/main/client.js";

const listDescriptions = cache((word: string, partOfSpeech?: string) =>
  clientApiClient.listDescriptions(word, { partOfSpeech })
);

const Options = ({ onLoad }: { onLoad: () => void }): JSX.Element | null => {
  const { partOfSpeech, word, setDescription } = useExampleForm();
  const descriptions = use(listDescriptions(word, partOfSpeech));

  useEffect(() => {
    onLoad();

    if (descriptions[0]) {
      setDescription(descriptions[0]);
    }
  }, [descriptions, setDescription, onLoad]);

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
  const { description, setDescription } = useExampleForm();
  const [key, setKey] = useState(0);

  return (
    <Select id={id} onChange={setDescription} value={description}>
      <Suspense>
        <Options onLoad={() => setKey(key + 1)} />
      </Suspense>
    </Select>
  );
};
