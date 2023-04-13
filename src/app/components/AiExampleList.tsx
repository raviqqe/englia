import styles from "./AiExampleList.module.scss";
import { LinkedText } from "./LinkedText";
import { LoadingEllipsis } from "./LoadingEllipsis";
import { AiIcon } from "./icons";
import { parseList } from "@/domain";

interface Props {
  words?: string[];
  list: string;
}

export const AiExampleList = ({ words, list }: Props): JSX.Element => (
  <div className={styles.container}>
    <div className={styles.icon}>
      <AiIcon />
    </div>
    <ul className={styles.examples}>
      {list ? (
        parseList(list).map((example) => (
          <li key={example}>
            <LinkedText words={words}>{example}</LinkedText>
          </li>
        ))
      ) : (
        <li>
          <LoadingEllipsis className={styles.loading} />
        </li>
      )}
    </ul>
  </div>
);
