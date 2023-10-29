import { Card } from "../Card.jsx";
import { ExternalLink } from "../ExternalLink.jsx";
import { Link } from "../Link.jsx";
import styles from "./ReferenceList.module.scss";
import {
  buildAntonymUrl,
  buildSynonymLinkTitle,
  buildAntonymLinkTitle,
  buildSynonymUrl,
} from "@/app/utility.js";
import { wikipediaPageFetcher } from "@/main/edge/wikipedia-page-fetcher.js";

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
    <Card className={className} title="See more...">
      <ul className={styles.links}>
        <li>
          <Link href={buildSynonymUrl(word)}>
            {buildSynonymLinkTitle(word)}
          </Link>
        </li>
        <li>
          <Link href={buildAntonymUrl(word)}>
            {buildAntonymLinkTitle(word)}
          </Link>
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
