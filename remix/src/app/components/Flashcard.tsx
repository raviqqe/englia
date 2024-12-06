import classNames from "classnames/bind.js";
import { type JSX } from "react";
import { buildDefinitionUrl } from "../utility.js";
import styles from "./Flashcard.module.css";
import { Link } from "./Link.js";

const classes = classNames.bind(styles);

interface Props {
  description: string;
  partOfSpeech: string;
  word: string;
}

export const Flashcard = ({
  description,
  partOfSpeech,
  word,
}: Props): JSX.Element => (
  <div className={styles.container}>
    <div className={classes("card", "front")}>
      <h2 className={styles.word}>{word}</h2>
    </div>
    <div className={classes("card", "back")}>
      <div className={styles.definition}>
        <h3 className={styles.partOfSpeech}>{partOfSpeech}</h3>
        <div className={styles.descriptionContainer}>
          <p className={styles.description}>{description}</p>
          <Link className={styles.link} to={buildDefinitionUrl(word)}>
            Learn more...
          </Link>
        </div>
      </div>
    </div>
  </div>
);
