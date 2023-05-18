import { RetryButton } from "./RetryButton.js";
import styles from "./page.module.scss.js";

export default (): JSX.Element => (
  <>
    <RetryButton />
    <p className={styles.message}>
      You went through all words in this list! 🎉
    </p>
  </>
);
