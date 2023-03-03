import styles from "./SubscriptionDescription.module.scss.js";

export const SubscriptionDescription = (): JSX.Element => (
  <div className={styles.container}>
    <p>A premium plan provides:</p>
    <ul>
      <li>Infinite search history</li>
      <li>Infinite word lists</li>
    </ul>
    <p>
      Currently, you can subscribe the premium plan only through Android apps.
    </p>
  </div>
);
