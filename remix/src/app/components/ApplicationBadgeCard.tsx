import classNames from "classnames";
import type { JSX } from "react";
import styles from "./ApplicationBadgeCard.module.scss";
import { ApplicationBadgeSet } from "./ApplicationBadgeSet.js";

interface Props {
  className?: string;
}

export const ApplicationBadgeCard = ({ className }: Props): JSX.Element => (
  <div className={classNames(styles.root, className)}>
    <div className={styles.content}>
      <h2 className={styles.title}>Install anywhere!</h2>
      <ApplicationBadgeSet />
    </div>
  </div>
);
