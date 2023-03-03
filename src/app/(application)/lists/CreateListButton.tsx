"use client";

import styles from "./CreateListButton.module.scss";
import { AddIcon } from "@/app/components/index";
import { useApplication } from "@/app/hooks/index";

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
