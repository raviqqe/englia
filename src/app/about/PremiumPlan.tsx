import styles from "./PremiumPlan.module.scss";

export const PremiumPlan = (): JSX.Element => (
  <section className={styles.container}>
    <h2>Premium plan</h2>
    <ul>
      <li>Infinite search history</li>
      <li>Richer word information</li>
    </ul>
  </section>
);
