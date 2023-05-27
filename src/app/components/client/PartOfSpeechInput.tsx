"use client";

import { Suspense, cache, use, useState } from "react";
import { Select } from "../Select.jsx";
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

export const PartOfSpeechInput = ({ id }: Props): JSX.Element => {
  const [input, setInput] = useState("");

  return (
    <Select id={id} onChange={setInput} placeholder="noun" value={input}>
      <Suspense>
        <PartsOfSpeech word={input} />
      </Suspense>
    </Select>
  );
};
