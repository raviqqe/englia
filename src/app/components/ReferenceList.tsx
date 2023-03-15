import { ExternalLink } from "./ExternalLink";
import styles from "./ReferenceList.module.scss";

interface IProps {
  word: string;
}

export const ReferenceList = ({ word }: IProps): JSX.Element => {
  return (
    <div className={styles.container}>
      <h2>References</h2>
      <ul>
        <li>
          <ExternalLink
            href={`https://en.wikipedia.org/w/index.php?search=${word}`}
          >
            Search {word} in Wikipedia
          </ExternalLink>
        </li>
        <li>
          <ExternalLink href={`https://en.wiktionary.org/wiki/${word}`}>
            {word} - Wiktionary
          </ExternalLink>
        </li>
      </ul>
    </div>
  );
};
