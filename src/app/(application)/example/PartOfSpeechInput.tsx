"use client";

import { Suspense, cache, use, useEffect } from "react";
import { useExampleForm } from "./hooks/example.jsx";
import { Select } from "@/app/components.js";
import { clientApiClient } from "@/main/client.js";

const listPartsOfSpeech = cache((word: string) =>
  clientApiClient.listPartsOfSpeech(word)
);

const Options = (): JSX.Element | null => {
  const { partOfSpeech, setPartOfSpeech, word } = useExampleForm();
  const parts = use(listPartsOfSpeech(word));

  useEffect(() => {
    if (parts.includes(partOfSpeech)) {
      // Reset to the same value after options loaded.
      setPartOfSpeech(partOfSpeech);
      return;
    }

    if (parts[0]) {
      setPartOfSpeech(parts[0]);
    }
  }, [parts, partOfSpeech, setPartOfSpeech]);

  return word ? (
    <>
      {parts.map((part) => (
        <option key={part} value={part}>
          {part}
        </option>
      ))}
    </>
  ) : null;
};

interface Props {
  id: string;
}

export const PartOfSpeechInput = (props: Props): JSX.Element => {
  const { partOfSpeech, setPartOfSpeech } = useExampleForm();

  return (
    <Select {...props} onChange={setPartOfSpeech} value={partOfSpeech}>
      <Suspense>
        <Options />
      </Suspense>
    </Select>
  );
};
