import classNames from "classnames";
import { ExternalLink } from "./ExternalLink";
import styles from "./ReferenceList.module.scss";

interface IProps {
  className?: string;
  word: string;
}

export const ReferenceList = ({ className, word }: IProps): JSX.Element => {
  return (
    <div className={classNames(styles.container, className)}>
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
