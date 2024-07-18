"use client";

import { type WordList } from "@dictionary/domain";
import { useEffect, useId, useState } from "react";
import styles from "./WordListCheckBox.module.css";
import { useAsyncMemo } from "~/app/hooks/async-memo.js";
import { wordListRepository } from "~/main/client/word-list-repository.js";
import { wordListWordCreator } from "~/main/client/word-list-word-creator.js";

interface Props {
  list: WordList;
  word: string;
}

export const WordListCheckBox = ({ list, word }: Props): JSX.Element => {
  const id = useId();
  const defaultChecked = useAsyncMemo(
    () => wordListRepository.containsWord(list.id, word),
    [list.id, word],
  );
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    setChecked(!!defaultChecked);
  }, [defaultChecked]);

  return (
    <div className={styles.container}>
      <input
        checked={checked}
        disabled={defaultChecked === undefined}
        id={id}
        onChange={async ({ target: { checked } }) => {
          setChecked(checked);

          if (checked) {
            await wordListWordCreator.create(list.id, word);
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
