import styles from "./AiLoading.module.scss";
import { LoadingEllipsis } from "./LoadingEllipsis.jsx";

export const AiLoading = (): JSX.Element => (
  <LoadingEllipsis className={styles.loading} />
);
