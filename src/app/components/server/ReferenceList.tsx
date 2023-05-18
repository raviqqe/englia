import { Card } from "../Card.js";
import { ExternalLink } from "../ExternalLink.js";
import styles from "./ReferenceList.module.scss.js";
import { wikipediaPageFetcher } from "@/main/server.js";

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
