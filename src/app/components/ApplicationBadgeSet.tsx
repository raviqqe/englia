import { AndroidAppBadge } from "./AndroidAppBadge";
import styles from "./ApplicationBadgeSet.module.scss";
import { IOsAppBadge } from "./IOsAppBadge";
import { WebAppBadge } from "./WebAppBadge";
import { WindowsAppBadge } from "./WindowsAppBadge";

export const ApplicationBadgeSet = (): JSX.Element => (
  <div className={styles.container}>
    <WebAppBadge />
    <AndroidAppBadge />
    <IOsAppBadge />
    <WindowsAppBadge />
  </div>
);
