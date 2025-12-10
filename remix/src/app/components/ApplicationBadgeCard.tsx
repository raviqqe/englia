import styles from "./ApplicationBadgeCard.module.css";
import { ApplicationBadgeSet } from "./ApplicationBadgeSet.js";

export const ApplicationBadgeCard = () => (
  <div className={styles.root}>
    <ApplicationBadgeSet />
  </div>
);
