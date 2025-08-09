import type { JSX } from "react";
import styles from "./AiLoading.module.css";
import { LoadingEllipsis } from "./LoadingEllipsis.js";

export const AiLoading = (): JSX.Element => (
  <LoadingEllipsis className={styles.loading} />
);
