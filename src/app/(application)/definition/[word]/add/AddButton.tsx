"use client";

import { useRouter } from "next/navigation";
import { AddIcon, Button } from "@/app/components";
import { wordListRepository } from "@/entries/client/word-list-repository";

interface IProps {
  listIds: string[];
  word: string;
  disabled?: boolean;
}

export const AddButton = ({ listIds, word, disabled }: IProps): JSX.Element => {
  const router = useRouter();

  return (
    <Button
      disabled={disabled}
      icon={<AddIcon />}
      onClick={async () => {
        for (const listId of listIds) {
          await wordListRepository.createWord(listId, word);
        }

        router.back();
      }}
    >
      Add
    </Button>
  );
};
