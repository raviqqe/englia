import styles from "./AiLoading.module.scss.js";
import { LoadingEllipsis } from "./LoadingEllipsis.js";

export const AiLoading = (): JSX.Element => (
  <LoadingEllipsis className={styles.loading} />
);
