"use client";

import styles from "./CreateListButton.module.scss";
import { AddIcon } from "@/app/components";
import { wordListCreator } from "@/entries/client/word-list-creator";

interface IProps {
  onCreate?: () => void;
}

export const CreateListButton = ({ onCreate }: IProps): JSX.Element => {
  return (
    <button
      aria-label="Create a new list"
      className={styles.container}
      onClick={async () => {
        const name = window.prompt("List name?");

        if (!name) {
          return;
        }

        await wordListCreator.create({ name });
        onCreate?.();
      }}
    >
      <AddIcon className={styles.icon} />
    </button>
  );
};
