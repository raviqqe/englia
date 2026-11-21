import { parseList } from "@dictionary/domain";
import type { JSX } from "react";
import styles from "./AiExampleList.module.css";
import { LinkedText } from "./LinkedText.js";

interface Props {
  linkDisabled?: boolean;
  list: string;
  words?: string[];
}

export const AiExampleList = ({
  linkDisabled,
  list,
  words,
}: Props): JSX.Element => (
  <ul className={styles.examples}>
    {parseList(list).map((example) => (
      <li key={example}>
        <LinkedText linkDisabled={linkDisabled} words={words}>
          {example}
        </LinkedText>
      </li>
    ))}
  </ul>
);
