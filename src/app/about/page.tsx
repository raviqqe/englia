import styles from "./page.module.scss";
import { Link } from "@/app/components/Link.jsx";
import { WordNotFoundMessage } from "@/app/components/WordNotFoundMessage.jsx";
import { WordDefinition } from "@/app/components/server/WordDefinition.jsx";
import { buildDefinitionUrl } from "@/app/utility.js";
import { wordDefinitionFinder } from "@/main/edge/word-definition-finder.js";

export const runtime = "experimental-edge";

interface Props {
  searchParams?: { word?: string };
}

export default async ({
  searchParams: { word = "infinity" } = {},
}: Props): Promise<JSX.Element> => {
  const definition = await wordDefinitionFinder.find(word);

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
