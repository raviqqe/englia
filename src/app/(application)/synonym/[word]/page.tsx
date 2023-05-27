import styles from "./page.module.scss";
import { SynonymSet } from "@/app/components/client.js";
import { AiBadge, Title, WordNotFoundMessage } from "@/app/components.js";
import { decodeWordSlug } from "@/app/utilities.js";
import { serverApiClient } from "@/main/edge.js";

export const runtime = "edge";

interface Props {
  params: {
    word: string;
  };
}

export default async ({ params: { word } }: Props): Promise<JSX.Element> => {
  word = decodeWordSlug(word, "");

  return (
    <div className={styles.container}>
      <Title badge={<AiBadge />}>Synonyms of "{word}"</Title>
      {(await serverApiClient.checkWordDefinitionExistence(word)) ? (
        <SynonymSet word={word} />
      ) : (
        <WordNotFoundMessage word={word} />
      )}
    </div>
  );
};
