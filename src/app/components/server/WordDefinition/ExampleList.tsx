"use client";

import { LinkedText } from "../../LinkedText";
import styles from "./ExampleList.module.scss";
import { useExamples } from "./hooks/examples";

interface IProps {
  examples: string[];
}

export const ExampleList = ({ examples }: IProps): JSX.Element | null => {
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
