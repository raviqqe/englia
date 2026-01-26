import type { JSX } from "react";
import styles from "./PremiumPlanDescription.module.css";

export const PremiumPlanDescription = (): JSX.Element => (
  <div className={styles.root}>
    <p>Subscribe to the premium plan for unlimited experience.</p>
    <p>
      You can subscribe the premium plan only via the Web app at
      https://englia.app.
    </p>
  </div>
);
