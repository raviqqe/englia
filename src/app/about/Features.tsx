import styles from "./Features.module.scss";

export const Features = (): JSX.Element => (
  <section className={styles.container}>
    <div>
      <h2>Features</h2>
      <ul>
        <li>Fast word search</li>
        <li>Device sync</li>
      </ul>
    </div>
  </section>
);
