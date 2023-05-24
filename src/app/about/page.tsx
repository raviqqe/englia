import styles from "./page.module.scss";
import { Link, WordNotFoundMessage } from "@/app/components";
import { WordDefinition } from "@/app/components/server";
import { buildDefinitionUrl } from "@/app/utilities";
import { dictionaryService } from "@/main/server/web-dictionary-service";

export const runtime = "edge";

interface Props {
  searchParams?: { word?: string };
}

export default async ({
  searchParams: { word = "infinity" } = {},
}: Props): Promise<JSX.Element> => {
  const definition = await dictionaryService.search(word);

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
