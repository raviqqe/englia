import { type Metadata } from "next";
import styles from "./page.module.scss";
import { Link, WordNotFoundMessage } from "@/app/components";
import { WordDefinition } from "@/app/components/server";
import { buildCanonicalUrl, buildDefinitionUrl } from "@/app/utilities";
import { wordSearcher } from "@/main/server";

export const dynamic = "force-static";

export const metadata: Metadata = {
  alternates: {
    canonical: buildCanonicalUrl("/about"),
  },
};

interface Props {
  searchParams?: { word?: string };
}

export default async ({
  searchParams: { word } = {},
}: Props): Promise<JSX.Element> => {
  word = word ?? "infinity";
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
