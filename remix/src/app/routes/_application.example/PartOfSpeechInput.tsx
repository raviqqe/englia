import { useAsyncMemo } from "@raviqqe/react-hooks";
import { type JSX, useEffect } from "react";
import { Select } from "~/app/components/Select.js";
import { clientApiClient } from "~/main/client/client-api-client.js";
import { useExampleForm } from "./hooks/example.js";

interface Props {
  id: string;
}

export const PartOfSpeechInput = ({ id }: Props): JSX.Element => {
  const { partOfSpeech, setPartOfSpeech, word } = useExampleForm();
  const partsOfSpeech = useAsyncMemo(
    () => clientApiClient.listPartsOfSpeech(word),
    [word],
  );

  useEffect(() => {
    if (!partsOfSpeech?.includes(partOfSpeech) && partsOfSpeech?.[0]) {
      setPartOfSpeech(partsOfSpeech[0]);
    }
  }, [partsOfSpeech, partOfSpeech, setPartOfSpeech]);

  return (
    <Select
      disabled={!partsOfSpeech?.length}
      id={id}
      onChange={setPartOfSpeech}
      value={partOfSpeech}
    >
      {partsOfSpeech?.map((part) => (
        <option key={part} value={part}>
          {part}
        </option>
      ))}
    </Select>
  );
};
