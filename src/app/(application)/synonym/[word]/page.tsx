import styles from "./page.module.scss";
import { Title } from "@/app/components";
import { decodeWordSlug } from "@/app/utilities";

export const dynamic = "force-static";

interface Props {
  params: {
    word: string;
  };
}

export default ({ params: { word } }: Props): JSX.Element => {
  word = decodeWordSlug(word, "");

  return (
    <div className={styles.container}>
      <Title>Synonyms of "{word}"</Title>
    </div>
  );
};
