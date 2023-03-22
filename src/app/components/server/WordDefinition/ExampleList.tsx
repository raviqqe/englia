"use client";

import { LinkedText } from "../../LinkedText";
import styles from "./ExampleList.module.scss";
import { useExamples } from "./hooks/examples";

interface Props {
  examples: string[];
}

export const ExampleList = ({ examples }: Props): JSX.Element | null => {
  const { on } = useExamples();

  return examples.length && on ? (
    <ul className={styles.container}>
      {examples.map((example) => (
        <li key={example}>
          <LinkedText>{example}</LinkedText>
        </li>
      ))}
    </ul>
  ) : null;
};
