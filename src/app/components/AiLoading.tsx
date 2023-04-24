import { Ai } from "./Ai.js";
import styles from "./AiLoading.module.scss.js";
import { LoadingEllipsis } from "./LoadingEllipsis.js";

export const AiLoading = (): JSX.Element => (
  <Ai>
    <LoadingEllipsis className={styles.loading} />
  </Ai>
);
