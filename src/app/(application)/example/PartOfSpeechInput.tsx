"use client";

import { Suspense, cache, use } from "react";
import { useExampleForm } from "./hooks/example.jsx";
import { Select } from "@/app/components.js";
import { clientApiClient } from "@/main/client.js";

const listPartsOfSpeech = cache((word: string) =>
  clientApiClient.listPartsOfSpeech(word)
);

const PartsOfSpeech = ({ word }: { word: string }): JSX.Element => (
  <>
    {use(listPartsOfSpeech(word)).map((word) => (
      <option key={word} value={word} />
    ))}
  </>
);

interface Props {
  id: string;
}

export const PartOfSpeechInput = (props: Props): JSX.Element => {
  const { word, setPartOfSpeech } = useExampleForm();

  return (
    <Select {...props} onChange={setPartOfSpeech}>
      <Suspense>
        <PartsOfSpeech word={word} />
      </Suspense>
    </Select>
  );
};
