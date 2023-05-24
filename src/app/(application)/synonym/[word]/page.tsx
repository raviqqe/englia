import styles from "./page.module.scss";
import { AiBadge, Title } from "@/app/components";
import { SynonymSet } from "@/app/components/client";
import { decodeWordSlug } from "@/app/utilities";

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
      <SynonymSet word={word} />
    </div>
  );
};
