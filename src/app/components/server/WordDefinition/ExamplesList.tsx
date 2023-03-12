"use client";

import { LinkedText } from "../../LinkedText";
import styles from "./ExamplesList.module.scss";
import { useExamples } from "./hooks/examples";

interface IProps {
  examples: string[];
}

export const ExamplesList = ({ examples }: IProps): JSX.Element | null => {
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
