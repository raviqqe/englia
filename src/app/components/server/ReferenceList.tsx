import classNames from "classnames";
import { ExternalLink } from "./ExternalLink";
import styles from "./ReferenceList.module.scss";

interface IProps {
  className?: string;
  word: string;
}

export const ReferenceList = ({ className, word }: IProps): JSX.Element => {
  const encodedWord = encodeURIComponent(word);

  return (
    <div className={classNames(styles.container, className)}>
      <h2 className={styles.title}>References</h2>
      <ul className={styles.links}>
        <li>
          <ExternalLink
            href={`https://en.wikipedia.org/w/index.php?search=${encodedWord}`}
          >
            {word} - Wikipedia
          </ExternalLink>
        </li>
        <li>
          <ExternalLink href={`https://en.wiktionary.org/wiki/${encodedWord}`}>
            {word} - Wiktionary
          </ExternalLink>
        </li>
      </ul>
    </div>
  );
};
