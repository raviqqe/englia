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

export const Flashcard = ({ word, definition }: IProps): JSX.Element => {
  const [answer, toggle] = useToggle(false);

  return (
    <button className={styles.container} onClick={toggle}>
      <div className={classes("word", { hidden: answer })}>{word}</div>
      <div className={classes("definition", { hidden: !answer })}>
        {definition}
      </div>
    </button>
  );
};
