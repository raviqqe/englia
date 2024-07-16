"use client";

import { Suspense, cache, use, useEffect } from "react";
import { useExampleForm } from "./hooks/example.jsx";
import { Select } from "@/app/components/Select.jsx";
import { clientApiClient } from "@/main/client/client-api-client.js";

const listPartsOfSpeech = cache(
  async (word: string): Promise<string[]> =>
    word ? (await clientApiClient.listPartsOfSpeech(word)) ?? [] : [],
);

const Input = ({ id }: { id: string }): JSX.Element | null => {
  const { partOfSpeech, setPartOfSpeech, word } = useExampleForm();
  const partsOfSpeech = use(listPartsOfSpeech(word));

  useEffect(() => {
    if (!partsOfSpeech.includes(partOfSpeech) && partsOfSpeech[0]) {
      setPartOfSpeech(partsOfSpeech[0]);
    }
  }, [partsOfSpeech, partOfSpeech, setPartOfSpeech]);

  return (
    <Select
      disabled={!partsOfSpeech.length}
      id={id}
      onChange={setPartOfSpeech}
      value={partOfSpeech}
    >
      {partsOfSpeech.map((part) => (
        <option key={part} value={part}>
          {part}
        </option>
      ))}
    </Select>
  );
};

interface Props {
  id: string;
}

export const PartOfSpeechInput = ({ id }: Props): JSX.Element => (
  <Suspense fallback={<Select disabled id={id} />}>
    <Input id={id} />
  </Suspense>
);
