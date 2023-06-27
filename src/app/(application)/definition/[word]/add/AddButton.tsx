"use client";

import { useRouter } from "next/navigation.js";
import { Button } from "@/app/components.js";
import { AddIcon } from "@/app/components/icons/AddIcon.jsx";
import { wordListWordCreator } from "@/main/client.js";

interface Props {
  listIds: string[];
  word: string;
  disabled?: boolean;
}

export const AddButton = ({ listIds, word, disabled }: Props): JSX.Element => {
  const router = useRouter();

  return (
    <Button
      disabled={disabled}
      icon={<AddIcon />}
      onClick={async () => {
        for (const listId of listIds) {
          await wordListWordCreator.create(listId, word);
        }

        router.back();
      }}
    >
      Add
    </Button>
  );
};
