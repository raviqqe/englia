import { parseList } from "@dictionary/domain";
import styles from "./AiExampleList.module.scss";
import { LinkedText } from "./LinkedText.jsx";

interface Props {
  words?: string[];
  list: string;
}

export const AiExampleList = ({ words, list }: Props): JSX.Element => (
  <ul className={styles.examples}>
    {parseList(list).map((example) => (
      <li key={example}>
        <LinkedText words={words}>{example}</LinkedText>
      </li>
    ))}
  </ul>
);
