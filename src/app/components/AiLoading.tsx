import styles from "./AiLoading.module.scss";
import { LoadingEllipsis } from "./LoadingEllipsis.js";

export const AiLoading = (): JSX.Element => (
  <LoadingEllipsis className={styles.loading} />
);
