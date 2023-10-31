import { RetryButton } from "./RetryButton.js";
import styles from "./page.module.scss";

export const runtime = "edge";

export default (): JSX.Element => (
  <>
    <RetryButton />
    <p className={styles.message}>
      You went through all words in this list! 🎉
    </p>
  </>
);
