import { Ai } from "./Ai";
import styles from "./AiLoading.module.scss";
import { LoadingEllipsis } from "./LoadingEllipsis";

export const AiLoading = (): JSX.Element => (
  <Ai>
    <LoadingEllipsis className={styles.loading} />
  </Ai>
);
