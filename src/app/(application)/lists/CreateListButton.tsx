"use client";

import { AddIcon } from "@/app/components";
import { useApplication } from "@/app/hooks";
import styles from "./CreateListButton.module.scss";

interface IProps {
  onCreate?: () => void;
}

export const CreateListButton = ({ onCreate }: IProps): JSX.Element => {
  const application = useApplication();

  return (
    <button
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
