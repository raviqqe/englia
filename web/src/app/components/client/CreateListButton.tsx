import type { JSX } from "react";
import { wordListCreator } from "~/main/client/word-list-creator.js";
import { AddIcon } from "../icons/AddIcon.js";
import styles from "./CreateListButton.module.css";

const label = "Create a list";

interface Props {
  onCreate?: () => void;
}

export const CreateListButton = ({ onCreate }: Props): JSX.Element => (
  <button
    aria-label={label}
    className={styles.root}
    onClick={async () => {
      const name = window.prompt("List name?");

      if (!name) {
        return;
      }

      await wordListCreator.create(name);
      onCreate?.();
    }}
    title={label}
    type="button"
  >
    <AddIcon className={styles.icon} />
  </button>
);
