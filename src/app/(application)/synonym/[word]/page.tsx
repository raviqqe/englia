import styles from "./page.module.scss";
import { SynonymSet } from "@/app/components/client.js";
import { AiBadge, Title, WordNotFoundMessage } from "@/app/components.js";
import { decodeWordSlug } from "@/app/utilities.js";
import { clientApiClient } from "@/main/client.js";
import { use } from "react";

export const runtime = "edge";

interface Props {
  params: {
    word: string;
  };
}

export default ({ params: { word } }: Props): JSX.Element => {
  word = decodeWordSlug(word, "");

  return (
    <div className={styles.container}>
      <Title badge={<AiBadge />}>Synonyms of "{word}"</Title>
      {use(clientApiClient.checkWordDefinitionExistence(word)) ? (
        <SynonymSet word={word} />
      ) : (
        <WordNotFoundMessage word={word} />
      )}
    </div>
  );
};
