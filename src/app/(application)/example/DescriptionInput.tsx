"use client";

import { Suspense, cache, use } from "react";
import { useExampleForm } from "./hooks/example.jsx";
import { Select } from "@/app/components.js";
import { clientApiClient } from "@/main/client.js";

const listDescriptions = cache((word: string, partOfSpeech?: string) =>
  clientApiClient.listDescriptions(word, { partOfSpeech })
);

const Options = ({
  word,
  partOfSpeech,
}: {
  word: string;
  partOfSpeech?: string;
}): JSX.Element | null =>
  word && partOfSpeech ? (
    <>
      {use(listDescriptions(word, partOfSpeech)).map((description) => (
        <option key={description} value={description}>
          {description}
        </option>
      ))}
    </>
  ) : null;

interface Props {
  id: string;
}

export const DescriptionInput = ({ id }: Props): JSX.Element => {
  const { current, definition, partOfSpeech, word, setDefinition } =
    useExampleForm();

  return (
    <Select
      defaultValue={current.definition}
      value={definition}
      id={id}
      onChange={setDefinition}
    >
      <Suspense>
        <Options partOfSpeech={partOfSpeech} word={word} />
      </Suspense>
    </Select>
  );
};
