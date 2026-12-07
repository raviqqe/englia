import type { JSX } from "react";
import { RetryButton } from "./RetryButton.js";
import styles from "./route.module.css";

export default (): JSX.Element => (
  <>
    <RetryButton />
    <p className={styles.message}>
      You went through all words in this list! 🎉
    </p>
  </>
);
