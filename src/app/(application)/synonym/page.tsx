import { SearchPromotion } from "../definition/SearchPromotion";
import styles from "./page.module.scss";
import { AiBadge, Title } from "@/app/components";

export const runtime = "edge";

export default (): JSX.Element => (
  <div className={styles.container}>
    <Title badge={<AiBadge />}>Synonyms</Title>
    <div className={styles.content}>
      <SearchPromotion className={styles.promotion} />
    </div>
  </div>
);
