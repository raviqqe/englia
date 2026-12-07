import type { JSX } from "react";
import styles from "./ProPlanDescription.module.css";

export const ProPlanDescription = (): JSX.Element => (
  <div className={styles.root}>
    <p>Subscribe to the Pro plan for unlimited experience!</p>
    <p>
      You can subscribe to the Pro plan only via our Web app's profile page.
      Currently, the Pro plan is available only for the limited users.
    </p>
  </div>
);
