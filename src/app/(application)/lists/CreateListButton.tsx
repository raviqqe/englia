"use client";

import styles from "./CreateListButton.module.scss.js";
import { AddIcon } from "@/app/components.js";
import { useApplication } from "@/app/hooks.js";

interface IProps {
  onCreate?: () => void;
}

export const CreateListButton = ({ onCreate }: IProps): JSX.Element => {
  const application = useApplication();

  return (
    <button
      aria-label="Create a new list"
      className={styles.container}
      onClick={async () => {
        const name = window.prompt("List name?");

        if (!name) {
          return;
        }

        await application?.wordListRepository.create({ name });
        onCreate?.();
      }}
    >
      <AddIcon className={styles.icon} />
    </button>
  );
};
