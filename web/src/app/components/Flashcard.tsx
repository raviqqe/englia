import classNames from "classnames/bind.js";
import type { JSX } from "react";
import type { LinkProps } from "react-router";
import { buildDefinitionUrl } from "../utility.js";
import styles from "./Flashcard.module.css";
import { Link } from "./Link.js";

const classes = classNames.bind(styles);

interface Props extends Pick<LinkProps, "prefetch"> {
  description: string;
  partOfSpeech: string;
  word: string;
}

export const Flashcard = ({
  description,
  partOfSpeech,
  prefetch = "viewport",
  word,
}: Props): JSX.Element => (
  <div className={styles.root}>
    <div className={classes("card", "front")}>
      <h2 className={styles.word}>{word}</h2>
    </div>
    <div className={classes("card", "back")}>
      <div className={styles.definition}>
        <h3 className={styles.partOfSpeech}>{partOfSpeech}</h3>
        <div className={styles.descriptionContainer}>
          <p className={styles.description}>{description}</p>
          <Link
            className={styles.link}
            prefetch={prefetch}
            to={buildDefinitionUrl(word)}
          >
            Learn more...
          </Link>
        </div>
      </div>
    </div>
  </div>
);
