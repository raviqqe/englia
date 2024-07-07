import classNames from "classnames";
import { Card } from "../Card.jsx";
import { ExternalLink } from "../ExternalLink.jsx";
import { ReferenceLink } from "../ReferenceLink.jsx";
import styles from "./ReferenceList.module.css";
import {
  buildAntonymLinkTitle,
  buildAntonymUrl,
  buildSynonymLinkTitle,
  buildSynonymUrl,
} from "@/app/utility.js";
import { wikipediaPageFetcher } from "@/main/home-edge/wikipedia-page-fetcher.js";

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
    <Card className={className} title="Learn more...">
      <ul className={classNames(styles.links, styles.special)}>
        <li>
          <ReferenceLink
            className={styles.synonyms}
            href={buildSynonymUrl(word)}
            title={buildSynonymLinkTitle(word)}
          >
            <b>Synonyms</b> of "{word}"
          </ReferenceLink>
        </li>
        <li>
          <ReferenceLink
            className={styles.antonyms}
            href={buildAntonymUrl(word)}
            title={buildAntonymLinkTitle(word)}
          >
            <b>Antonyms</b> of "{word}"
          </ReferenceLink>
        </li>
      </ul>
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
    </Card>
  );
};
