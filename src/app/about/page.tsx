import styles from "./page.module.scss.js";
import { Link, WordNotFoundMessage } from "@/app/components.js";
import { WordDefinition } from "@/app/components/server.js";
import { buildDefinitionUrl } from "@/app/utilities.js";
import { wordSearcher } from "@/main/server.js";

// TODO Enable SSG.
// export const dynamic = "force-static";

interface Props {
  searchParams?: { word?: string };
}

export default async ({
  searchParams: { word = "infinity" } = {},
}: Props): Promise<JSX.Element> => {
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
        <Link href={buildDefinitionUrl(word)}>View in Web App</Link>
      </div>
    </div>
  );
};
