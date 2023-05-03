import styles from "./page.module.scss";
import { AiBadge, Title } from "@/app/components";

export default (): JSX.Element => (
  <div className={styles.container}>
    <Title badge={<AiBadge />}>Synonyms</Title>
  </div>
);
