import classNames from "classnames";
import styles from "./OpenGraphWordDefinition.module.css";
import { PartOfSpeechList } from "./WordDefinitionPreview/PartOfSpeechList.jsx";

interface Props {
  className?: string;
  word: string;
  partsOfSpeech: string[];
  description: string;
}

export const OpenGraphWordDefinition = ({
  className,
  word,
  partsOfSpeech,
  description,
}: Props): JSX.Element => (
  <div
    className={classNames(styles.container, className)}
    style={{ display: "flex" }}
  >
    <h1>{word}</h1>
    <div className={styles.content} style={{ display: "flex" }}>
      <div className={styles.partOfSpeechList} style={{ display: "flex" }}>
        <PartOfSpeechList partsOfSpeech={partsOfSpeech} />
      </div>
      {description}
    </div>
  </div>
);
