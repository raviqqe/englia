import { RetryButton } from "./RetryButton.jsx";
import styles from "./page.module.scss";

export const runtime = "experimental-edge";

export default (): JSX.Element => (
  <>
    <RetryButton />
    <p className={styles.message}>
      You went through all words in this list! 🎉
    </p>
  </>
);
