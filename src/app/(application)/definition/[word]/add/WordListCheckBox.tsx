"use client";

import { useEffect, useId, useState } from "react";
import { useAsync } from "react-use";
import styles from "./WordListCheckBox.module.scss.js";
import { type WordList } from "@/domain.js";
import { wordListRepository } from "@/main/client.js";

interface Props {
  list: WordList;
  word: string;
}

export const WordListCheckBox = ({ list, word }: Props): JSX.Element => {
  const id = useId();
  const { value: defaultChecked, loading } = useAsync(
    async () => wordListRepository.containsWord(list.id, word),
    [list.id, word]
  );
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    setChecked(!!defaultChecked);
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
      <label className={styles.label} htmlFor={id}>
        {list.name}
      </label>
    </div>
  );
};
