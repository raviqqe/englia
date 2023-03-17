"use client";

import classNames from "classnames/bind";
import { useToggle } from "react-use";
import styles from "./Flashcard.module.scss";

const classes = classNames.bind(styles);

interface IProps {
  word: string;
  partOfSpeech: string;
  definition: string;
}

export const Flashcard = ({
  word,
  partOfSpeech,
  definition,
}: IProps): JSX.Element => {
  const [answer, toggle] = useToggle(false);

  return (
    <button className={styles.container} onClick={toggle}>
      <h2 className={classes("word", { hidden: answer })}>{word}</h2>
      <div className={classes("definition", { hidden: !answer })}>
        <h3 className={styles.partOfSpeech}>{partOfSpeech}</h3>
        <p className={styles.description}>{definition}</p>
      </div>
    </button>
  );
};
