import { useEffect } from "react";
import { useExampleForm } from "./hooks/example.js";
import { Select } from "~/app/components/Select.js";
import { clientApiClient } from "~/main/client/client-api-client.js";
import { useAsyncMemo } from "~/app/hooks/async-memo.js";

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

  return partsOfSpeech === undefined ? (
    <Select disabled id={id} />
  ) : (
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
