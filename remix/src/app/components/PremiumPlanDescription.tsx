import { type JSX } from "react";
import styles from "./PremiumPlanDescription.module.css";

export const PremiumPlanDescription = (): JSX.Element => (
  <div className={styles.container}>
    <p>Subscribe to a premium plan for ad-free experience.</p>
    <p>Currently, the premium plan is available only in Android apps.</p>
  </div>
);
