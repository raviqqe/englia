"use client";

import { useId } from "react";
import styles from "./WordListCheckBox.module.scss";
import { type IWordList } from "@/domain";

interface IProps {
  list: IWordList;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export const WordListCheckBox = ({
  list,
  checked,
  onChange,
}: IProps): JSX.Element => {
  const id = useId();

  return (
    <div className={styles.container}>
      <input
        className={styles.input}
        checked={checked}
        id={id}
        onChange={(event) => onChange(event.currentTarget.checked)}
        type="checkbox"
      />
      <label htmlFor={id}>{list.name}</label>
    </div>
  );
};
