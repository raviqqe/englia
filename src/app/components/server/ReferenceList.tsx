import {
  buildAntonymUrl,
  buildSynonymLinkTitle,
  buildAntonymLinkTitle,
  buildSynonymUrl,
} from "@/app/utility.js";
import { Card } from "../Card.jsx";
import { ExternalLink } from "../ExternalLink.jsx";
import styles from "./ReferenceList.module.scss";
import { serverApiClient } from "@/main/edge.js";

interface Props {
  className?: string;
  word: string;
}

export const ReferenceList = async ({
  className,
  word,
}: Props): Promise<JSX.Element> => {
  const encodedWord = encodeURIComponent(word);
  const page = await serverApiClient.findWikipediaPage(word);

  return (
    <Card className={className} title="See more...">
      <ul className={styles.links}>
        <li>
          <ExternalLink href={buildSynonymUrl(word)}>
            {buildSynonymLinkTitle(word)}
          </ExternalLink>
        </li>
        <li>
          <ExternalLink href={buildAntonymUrl(word)}>
            {buildAntonymLinkTitle(word)}
          </ExternalLink>
        </li>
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
