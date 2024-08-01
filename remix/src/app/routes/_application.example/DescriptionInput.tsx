import { useEffect } from "react";
import { useExampleForm } from "./hooks/example.js";
import { Select } from "~/app/components/Select.js";
import { useAsyncMemo } from "~/app/hooks/async-memo.js";
import { clientApiClient } from "~/main/client/client-api-client.js";

interface Props {
  id: string;
}

export const DescriptionInput = ({ id }: Props): JSX.Element => {
  const { description, partOfSpeech, word, setDescription } = useExampleForm();
  const descriptions = useAsyncMemo(
    () => clientApiClient.listDescriptions(word, { partOfSpeech }),
    [word, partOfSpeech],
  );

  useEffect(() => {
    if (!descriptions?.includes(description) && descriptions?.[0]) {
      setDescription(descriptions[0]);
    }
  }, [descriptions, description, setDescription]);

  return descriptions === undefined ? (
    <Select disabled id={id} />
  ) : (
    <Select
      disabled={!descriptions.length}
      id={id}
      onChange={setDescription}
      value={description}
    >
      {descriptions.map((description) => (
        <option key={description} value={description}>
          {description}
        </option>
      ))}
    </Select>
  );
};
