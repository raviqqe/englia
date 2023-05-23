import { query } from "onerpc/client.js";
import { Card } from "../Card";
import { ExternalLink } from "../ExternalLink";
import styles from "./ReferenceList.module.scss";
import { type GET } from "@/app/api/wikipedia/pages/route";

interface Props {
  className?: string;
  word: string;
}

export const ReferenceList = async ({
  className,
  word,
}: Props): Promise<JSX.Element> => {
  const encodedWord = encodeURIComponent(word);
  const page = await query<typeof GET>("/api/wikipedia/pages", word);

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
