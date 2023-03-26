"use client";

import { useId } from "react";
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
  const { value: checked, loading } = useAsync(async () =>
    wordListRepository.containsWord(list.id, word)
  );

  return (
    <div className={styles.container}>
      <input
        defaultChecked={checked}
        disabled={loading}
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
