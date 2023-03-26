"use client";

import { useEffect, useId, useState } from "react";
import { useAsync } from "react-use";
import styles from "./WordListCheckBox.module.scss";
import { type WordList } from "@/domain";
import { wordListRepository } from "@/main/client";

interface Props {
  list: WordList;
  word: string;
}

export const WordListCheckBox = ({ list, word }: Props): JSX.Element => {
  const id = useId();
  const { value: defaultChecked, loading } = useAsync(async () =>
    wordListRepository.containsWord(list.id, word)
  );
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    if (typeof defaultChecked === "boolean") {
      setChecked(defaultChecked);
    }
  }, [defaultChecked]);

  return (
    <div className={styles.container}>
      <input
        checked={checked}
        disabled={loading}
        id={id}
        onChange={async ({ target: { checked } }) => {
          setChecked(checked);

          if (checked) {
            await wordListRepository.createWord(list.id, word);
          } else {
            await wordListRepository.deleteWord(list.id, word);
          }
        }}
        type="checkbox"
      />
      <label htmlFor={id}>{list.name}</label>
    </div>
  );
};
