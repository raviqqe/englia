"use client";

import { useRouter } from "next/navigation.js";
import { AddIcon, Button } from "@/app/components/index.js";
import { useApplication } from "@/app/hooks/index.js";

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
      disabled={disabled}
      icon={<AddIcon />}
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
