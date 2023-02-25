"use client";

import { useApplication } from "@/app/hooks";
import { FaPlus } from "react-icons/fa";
import styles from "./CreateListButton.module.scss";

export const CreateListButton = (): JSX.Element => {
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
      }}
    >
      <FaPlus />
    </button>
  );
};
