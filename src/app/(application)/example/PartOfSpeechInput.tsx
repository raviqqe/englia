"use client";

import { Suspense, cache, use, useEffect, useState } from "react";
import { useExampleForm } from "./hooks/example.jsx";
import { Select } from "@/app/components.js";
import { clientApiClient } from "@/main/client.js";

const listPartsOfSpeech = cache((word: string) =>
  clientApiClient.listPartsOfSpeech(word)
);

const Options = ({ onLoad }: { onLoad: () => void }): JSX.Element | null => {
  const { setPartOfSpeech, word } = useExampleForm();
  const partsOfSpeech = use(listPartsOfSpeech(word));

  useEffect(() => {
    onLoad();

    if (partsOfSpeech[0]) {
      setPartOfSpeech(partsOfSpeech[0]);
    }
  }, [partsOfSpeech, setPartOfSpeech, onLoad]);

  return word ? (
    <>
      {partsOfSpeech.map((part) => (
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
  const [key, setKey] = useState(0);

  return (
    <Select
      {...props}
      key={key}
      onChange={setPartOfSpeech}
      value={partOfSpeech}
    >
      <Suspense>
        <Options onLoad={() => setKey(key + 1)} />
      </Suspense>
    </Select>
  );
};
