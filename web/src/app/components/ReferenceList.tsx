import type { WikipediaPage } from "@dictionary/application/infrastructure";
import classNames from "classnames";
import type { JSX } from "react";
import {
  buildAntonymLinkTitle,
  buildAntonymUrl,
  buildSynonymLinkTitle,
  buildSynonymUrl,
} from "~/app/utility.js";
import { Card } from "./Card.js";
import { ExternalLink } from "./ExternalLink.js";
import { ReferenceLink } from "./ReferenceLink.js";
import styles from "./ReferenceList.module.scss";

interface Props {
  className?: string;
  page: WikipediaPage | null;
  word: string;
}

export const ReferenceList = ({
  className,
  page,
  word,
}: Props): JSX.Element => {
  const encodedWord = encodeURIComponent(word);

  return (
    <Card className={className} title="Learn more...">
      <ul className={classNames(styles.links, styles.special)}>
        <li>
          <ReferenceLink
            className={styles.synonyms}
            title={buildSynonymLinkTitle(word)}
            to={buildSynonymUrl(word)}
          >
            <b>Synonyms</b> of "{word}"
          </ReferenceLink>
        </li>
        <li>
          <ReferenceLink
            className={styles.antonyms}
            title={buildAntonymLinkTitle(word)}
            to={buildAntonymUrl(word)}
          >
            <b>Antonyms</b> of "{word}"
          </ReferenceLink>
        </li>
      </ul>
      <ul className={styles.links}>
        {page && (
          <li>
            <ExternalLink
              to={`https://en.wikipedia.org/w/index.php?search=${encodedWord}`}
            >
              {page.title} - Wikipedia
            </ExternalLink>
          </li>
        )}
        <li>
          <ExternalLink to={`https://en.wiktionary.org/wiki/${encodedWord}`}>
            {word} - Wiktionary
          </ExternalLink>
        </li>
      </ul>
    </Card>
  );
};
