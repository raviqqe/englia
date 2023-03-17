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
  const [flipped, toggle] = useToggle(false);

  return (
    <div className={styles.container}>
      <button className={classes("card", { flipped })} onClick={toggle}>
        <div className={classes("content", "front")}>
          <h2 className={styles.word}>{word}</h2>
        </div>
        <div className={classes("content", "back")}>
          <div className={styles.definition}>
            <h3 className={styles.partOfSpeech}>{partOfSpeech}</h3>
            <p className={styles.description}>{definition}</p>
          </div>
        </div>
      </button>
    </div>
  );
};
