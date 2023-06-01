"use client";

import { Suspense, cache, use, useEffect } from "react";
import { useExampleForm } from "./hooks/example.jsx";
import { Select } from "@/app/components.js";
import { clientApiClient } from "@/main/client.js";

const listPartsOfSpeech = cache((word: string) =>
  clientApiClient.listPartsOfSpeech(word)
);

const Options = ({ word }: { word: string }): JSX.Element | null => {
  const parts = use(listPartsOfSpeech(word));
  console.log("USE", { parts });
  const { partOfSpeech, setPartOfSpeech } = useExampleForm();

  useEffect(() => {
    console.log("EFFECT", { partOfSpeech, parts });
    if (parts.includes(partOfSpeech)) {
      return;
    }

    const [part] = parts;

    console.log("BEFORE SET", { partOfSpeech, part, parts });
    if (part) {
      console.log("SET", { partOfSpeech, part, parts });
      setPartOfSpeech(part);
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
  const { current, word, partOfSpeech, setPartOfSpeech } = useExampleForm();

  return (
    <Select
      {...props}
      defaultValue={current.partOfSpeech}
      onChange={setPartOfSpeech}
      value={partOfSpeech}
    >
      <Suspense>
        <Options word={word} />
      </Suspense>
    </Select>
  );
};
