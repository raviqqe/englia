"use client";

import { useApplication } from "@/app/hooks";
import { FaPlus } from "react-icons/fa";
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
      <FaPlus className={styles.icon} />
    </button>
  );
};
