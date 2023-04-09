"use client";

import classNames from "classnames/bind";
import { LinkedText } from "../../LinkedText";
import styles from "./ExampleList.module.scss";
import { useExamples } from "./hooks/examples";

const classes = classNames.bind(styles);

interface Props {
  examples: string[];
  word: string;
  variants: string[];
}

export const ExampleList = ({
  examples,
  word,
  variants,
}: Props): JSX.Element | null => {
  const { on } = useExamples();

  return examples.length ? (
    <ul className={classes("container", { on })}>
      {examples.map((example) => (
        <li className={styles.item} key={example}>
          <p className={styles.example}>
            {/* Avoid instantiating too many elements on SSG. */}
            {on ? (
              <LinkedText words={[word, ...variants]}>{example}</LinkedText>
            ) : (
              example
            )}
          </p>
        </li>
      ))}
    </ul>
  ) : null;
};
