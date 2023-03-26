"use client";

import { useId } from "react";
import styles from "./WordListCheckBox.module.scss";
import { type WordList } from "@/domain";
import { useAsync } from "react-use";
import { wordListRepository } from "@/main/client";

interface Props {
  list: WordList;
  word: string;
}

export const WordListCheckBox = ({ list, word }: Props): JSX.Element => {
  const id = useId();
  const { value: checked, loading } = useAsync(async () =>
    wordListRepository.containsWord(list.id, word)
  );

  return (
    <div className={styles.container}>
      <input
        disabled={loading}
        defaultChecked={checked}
        id={id}
        onChange={async (event) => {
          if (event.target.checked) {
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
