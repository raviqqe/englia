import styles from "./AiLoading.module.css";
import { LoadingEllipsis } from "./LoadingEllipsis.jsx";

export const AiLoading = (): JSX.Element => (
  <LoadingEllipsis className={styles.loading} />
);
