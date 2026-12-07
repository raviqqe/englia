import type { JSX } from "react";
import { useNavigate } from "react-router";
import { Button } from "~/app/components/Button.js";
import { AddIcon } from "~/app/components/icons/AddIcon.js";
import { wordListWordCreator } from "~/main/client/word-list-word-creator.js";

interface Props {
  disabled?: boolean;
  listIds: string[];
  word: string;
}

export const AddButton = ({ disabled, listIds, word }: Props): JSX.Element => {
  const navigate = useNavigate();

  return (
    <Button
      disabled={disabled}
      icon={<AddIcon />}
      onClick={async () => {
        for (const listId of listIds) {
          await wordListWordCreator.create(listId, word);
        }

        await navigate(-1);
      }}
    >
      Add
    </Button>
  );
};
