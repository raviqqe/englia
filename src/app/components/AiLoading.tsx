import { Ai } from "./Ai.jsx";
import styles from "./AiLoading.module.scss";
import { LoadingEllipsis } from "./LoadingEllipsis.jsx";

export const AiLoading = (): JSX.Element => (
  <Ai>
    <LoadingEllipsis className={styles.loading} />
  </Ai>
);
