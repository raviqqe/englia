import { SearchPromotion } from "../definition/SearchPromotion.jsx";
import styles from "./page.module.scss";
import { AiBadge, Title } from "@/app/components.js";

export const runtime = "nodejs";

export default (): JSX.Element => (
  <div className={styles.container}>
    <Title badge={<AiBadge />}>Synonyms</Title>
    <div className={styles.content}>
      <SearchPromotion className={styles.promotion} />
    </div>
  </div>
);
