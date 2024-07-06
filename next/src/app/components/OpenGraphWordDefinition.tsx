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
  <div className={classNames(styles.container, className)}>
    <h1>{word}</h1>
    <div className={styles.content}>
      <div className={styles.partsOfSpeech}>
        <PartOfSpeechList partsOfSpeech={partsOfSpeech} />
      </div>
      {description}
    </div>
  </div>
);
