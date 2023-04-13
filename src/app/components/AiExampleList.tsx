import { Ai } from "./Ai";
import styles from "./AiExampleList.module.scss";
import { LinkedText } from "./LinkedText";
import { parseList } from "@/domain";

interface Props {
  words?: string[];
  list: string;
}

export const AiExampleList = ({ words, list }: Props): JSX.Element => (
  <Ai multiLine>
    <ul className={styles.examples}>
      {parseList(list).map((example) => (
        <li key={example}>
          <LinkedText words={words}>{example}</LinkedText>
        </li>
      ))}
    </ul>
  </Ai>
);
