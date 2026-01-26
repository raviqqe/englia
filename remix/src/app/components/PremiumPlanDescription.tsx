import type { JSX } from "react";
import styles from "./PremiumPlanDescription.module.css";

export const PremiumPlanDescription = (): JSX.Element => (
  <div className={styles.root}>
    <p>Subscribe to the Pro plan for unlimited experience!</p>
    <p>
      You can subscribe to the Pro plan only via our Web app's profile page.
    </p>
  </div>
);
