import styles from "./PremiumPlanDescription.module.scss";

export const PremiumPlanDescription = (): JSX.Element => (
  <div className={styles.container}>
    <p>Subscribe to a premium plan for ad-free experience.</p>
    <p>
      Currently, you can subscribe to the premium plan only through Android
      apps.
    </p>
  </div>
);
