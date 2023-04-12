import { parseList } from "@/domain";
import styles from "./AiExampleList.module.scss";
import { LinkedText } from "./LinkedText";
import { AiIcon } from "./icons";

interface Props {
  words?: string[];
  list: string;
}

export const AiExampleList = ({ words, list }: Props): JSX.Element => (
  <div className={styles.ai}>
    <div className={styles.icon}>
      <AiIcon />
    </div>
    <ul className={styles.examples}>
      {parseList(list).map((example) => (
        <li key={example}>
          <LinkedText words={words}>{example}</LinkedText>
        </li>
      ))}
    </ul>
  </div>
);
