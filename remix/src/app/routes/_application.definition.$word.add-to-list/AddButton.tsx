import { useNavigate } from "@remix-run/react";
import { Button } from "~/app/components/Button.js";
import { AddIcon } from "~/app/components/icons/AddIcon.js";
import { wordListWordCreator } from "~/main/client/word-list-word-creator.js";

interface Props {
  listIds: string[];
  word: string;
  disabled?: boolean;
}

export const AddButton = ({ listIds, word, disabled }: Props): JSX.Element => {
  const navigate = useNavigate();

  return (
    <Button
      disabled={disabled}
      icon={<AddIcon />}
      onClick={async () => {
        for (const listId of listIds) {
          await wordListWordCreator.create(listId, word);
        }

        navigate(-1);
      }}
    >
      Add
    </Button>
  );
};
