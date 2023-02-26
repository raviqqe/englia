"use client";

import { IWordList } from "@/domain";
import { useId } from "react";
import styles from "./WordListCheckBox.module.scss";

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
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.currentTarget.checked)}
      />
      <label htmlFor={id}>{list.name}</label>
    </div>
  );
};
