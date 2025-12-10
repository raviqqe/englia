import classNames from "classnames";
import type { JSX } from "react";
import styles from "./ApplicationBadgeCard.module.css";
import { ApplicationBadgeSet } from "./ApplicationBadgeSet.js";

interface Props {
  className?: string;
}

export const ApplicationBadgeCard = ({ className }: Props): JSX.Element => (
  <div className={classNames(styles.root, className)}>
    <div className={styles.content}>
      <h2 className={styles.title}>Install App Anywhere</h2>
      <ApplicationBadgeSet />
    </div>
  </div>
);
