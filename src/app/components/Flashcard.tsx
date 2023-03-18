import classNames from "classnames/bind";
import { buildDefinitionUrl } from "../utilities";
import styles from "./Flashcard.module.scss";
import { Link } from "./Link";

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
}: IProps): JSX.Element => (
  <div className={styles.container}>
    <div className={styles.card}>
      <div className={classes("content", "front")}>
        <h2 className={styles.word}>{word}</h2>
      </div>
      <div className={classes("content", "back")}>
        <div className={styles.definition}>
          <h3 className={styles.partOfSpeech}>{partOfSpeech}</h3>
          <div className={styles.descriptionContainer}>
            <p className={styles.description}>{definition}</p>
            <Link className={styles.link} href={buildDefinitionUrl(word)}>
              See more...
            </Link>
          </div>
        </div>
      </div>
    </div>
  </div>
);
