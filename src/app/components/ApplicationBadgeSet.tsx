import classNames from "classnames";
import { AndroidAppBadge } from "./AndroidAppBadge";
import styles from "./ApplicationBadgeSet.module.scss";
import { IOsAppBadge } from "./IOsAppBadge";
import { WebAppBadge } from "./WebAppBadge";
import { WindowsAppBadge } from "./WindowsAppBadge";

interface Props {
  className?: string;
}

export const ApplicationBadgeSet = ({ className }: Props): JSX.Element => (
  <div className={classNames(styles.container, className)}>
    <WebAppBadge />
    <AndroidAppBadge />
    <IOsAppBadge />
    <WindowsAppBadge />
  </div>
);
