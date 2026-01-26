import type { JSX } from "react";
import styles from "./PremiumPlanDescription.module.css";

export const PremiumPlanDescription = (): JSX.Element => (
  <div className={styles.root}>
    <p>Subscribe to a premium plan for ad-free experience.</p>
    <p>
      Currently, you can subscribe the premium plan only via the Web app at
      https://englia.app.
    </p>
  </div>
);
