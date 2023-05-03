import { AiBadge, Title } from "@/app/components";
import styles from "./page.module.scss";

export default (): JSX.Element => (
  <div className={styles.container}>
    <Title badge={<AiBadge />}>Synonyms</Title>
  </div>
);
