"use client";

import { useId } from "react";
import styles from "./WordListCheckBox.module.scss";
import { type WordList } from "@/domain";

interface Props {
  list: WordList;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export const WordListCheckBox = ({
  list,
  checked,
  onChange,
}: Props): JSX.Element => {
  const id = useId();

  return (
    <div className={styles.container}>
      <input
        checked={checked}
        id={id}
        onChange={(event) => onChange(event.currentTarget.checked)}
        type="checkbox"
      />
      <label htmlFor={id}>{list.name}</label>
    </div>
  );
};
