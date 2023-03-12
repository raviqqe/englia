import styles from "./CreateListButton.module.scss";
import { AddIcon } from "@/app/components";
import { wordListCreator } from "@/main/client";

const label = "Create a list";

interface IProps {
  onCreate?: () => void;
}

export const CreateListButton = ({ onCreate }: IProps): JSX.Element => (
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
