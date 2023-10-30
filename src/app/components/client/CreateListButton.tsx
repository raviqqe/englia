"use client";

import { AddIcon } from "../icons/AddIcon.jsx";
import styles from "./CreateListButton.module.scss";
import { wordListCreator } from "@/main/client/word-list-creator.js";

const label = "Create a list";

interface Props {
  onCreate?: () => void;
}

export const CreateListButton = ({ onCreate }: Props): JSX.Element => (
  <button
    aria-label={label}
    className={styles.container}
    onClick={async () => {
      const name = window.prompt("List name?");

      if (!name) {
        return;
      }

      await wordListCreator.create(name);
      onCreate?.();
    }}
    title={label}
  >
    <AddIcon className={styles.icon} />
  </button>
);
