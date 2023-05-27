import { SearchPromotion } from "../definition/SearchPromotion.jsx";
import styles from "./page.module.scss";
import { AiBadge, Title, WordPillLink, WordPillList } from "@/app/components.js";
import configuration from "@/configuration.json";

export const runtime = "edge";

export default (): JSX.Element => (
  <div className={styles.container}>
    <Title badge={<AiBadge />}>Synonyms</Title>
    <div className={styles.content}>
      <SearchPromotion className={styles.promotion} />
      <WordPillList className={styles.words}>
        {configuration.synonym.words.map((word) => (
          <WordPillLink key={word} type="synonym" word={word} />
        ))}
      </WordPillList>
    </div>
  </div>
);
