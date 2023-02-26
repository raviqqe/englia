"use client";

import { AddIcon, Button } from "@/app/components";
import { useApplication } from "@/app/hooks";
import { useRouter } from "next/navigation";

interface IProps {
  listIds: string[];
  word: string;
  disabled?: boolean;
}

export const AddButton = ({ listIds, word, disabled }: IProps): JSX.Element => {
  const application = useApplication();
  const router = useRouter();

  return (
    <Button
      icon={<AddIcon />}
      disabled={disabled}
      onClick={async () => {
        for (const listId of listIds) {
          await application?.wordListRepository.createWord(listId, word);
        }

        router.back();
      }}
    >
      Add
    </Button>
  );
};
