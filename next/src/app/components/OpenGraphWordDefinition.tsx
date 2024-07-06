import classNames from "classnames";
import styles from "./OpenGraphWordDefinition.module.scss";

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
  <div className={classNames(styles.conatiner, className)}>
    <h1>{word}</h1>
    <ul></ul>
  </div>
);
