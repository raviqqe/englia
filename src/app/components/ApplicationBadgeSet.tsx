import classNames from "classnames";
import { AndroidAppBadge } from "./AndroidAppBadge.jsx";
import styles from "./ApplicationBadgeSet.module.scss";
import { IOsAppBadge } from "./IOsAppBadge.jsx";
import { WebAppBadge } from "./WebAppBadge.jsx";
import { WindowsAppBadge } from "./WindowsAppBadge.jsx";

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
