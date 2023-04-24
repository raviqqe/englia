import { type Metadata } from "next";
import styles from "./page.module.scss.js";
import { Link, WordNotFoundMessage } from "@/app/components.js";
import { WordDefinition } from "@/app/components/server.js";
import {
  buildCanonicalUrl,
  buildDefinitionUrl,
  decodeWordSlug,
} from "@/app/utilities.js";
import { wordSearcher } from "@/main/server.js";

export const dynamic = "force-static";

export const metadata: Metadata = {
  alternates: {
    canonical: buildCanonicalUrl("/about"),
  },
};

// This is never rendered on clients.
const defaultWord = "a";

interface Props {
  params: {
    word: string;
  };
}

export default async ({ params: { word } }: Props): Promise<JSX.Element> => {
  word = decodeWordSlug(word, defaultWord);
  const definition = await wordSearcher.search(word);

  return (
    <div className={styles.container}>
      <div className={styles.definition}>
        {definition ? (
          <WordDefinition definition={definition} />
        ) : (
          <WordNotFoundMessage word={word} />
        )}
      </div>
      <div className={styles.linkContainer}>
        <Link href={buildDefinitionUrl(word)}>View in App</Link>
      </div>
    </div>
  );
};
