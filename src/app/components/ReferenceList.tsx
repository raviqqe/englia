import { ExternalLink } from "./ExternalLink";
import styles from "./ReferenceList.module.scss";

interface IProps {
  word: string;
}

export const ReferenceList = ({ word }: IProps): JSX.Element => {
  return (
    <div className={styles.container}>
      <h2 className={styles.title}>References</h2>
      <ul className={styles.links}>
        <li>
          <ExternalLink
            href={`https://en.wikipedia.org/w/index.php?search=${word}`}
          >
            Wikipedia - {word}
          </ExternalLink>
        </li>
        <li>
          <ExternalLink href={`https://en.wiktionary.org/wiki/${word}`}>
            Wiktionary - {word}
          </ExternalLink>
        </li>
      </ul>
    </div>
  );
};
