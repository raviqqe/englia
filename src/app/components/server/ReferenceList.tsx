import classNames from "classnames";
import { ExternalLink } from "../ExternalLink";
import styles from "./ReferenceList.module.scss";
import { wikipediaPageFetcher } from "@/main/server";

interface Props {
  className?: string;
  word: string;
}

export const ReferenceList = async ({
  className,
  word,
}: Props): Promise<JSX.Element> => {
  const encodedWord = encodeURIComponent(word);
  const page = await wikipediaPageFetcher.fetch(word);

  return (
    <div className={classNames(styles.container, className)}>
      <h2 className={styles.title}>See more...</h2>
      <ul className={styles.links}>
        {page && (
          <li>
            <ExternalLink
              href={`https://en.wikipedia.org/w/index.php?search=${encodedWord}`}
            >
              {page.title} - Wikipedia
            </ExternalLink>
          </li>
        )}
        <li>
          <ExternalLink href={`https://en.wiktionary.org/wiki/${encodedWord}`}>
            {word} - Wiktionary
          </ExternalLink>
        </li>
      </ul>
    </div>
  );
};
