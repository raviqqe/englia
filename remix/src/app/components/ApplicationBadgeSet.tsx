import classNames from "classnames";
import type { JSX } from "react";
import { AndroidAppBadge } from "./AndroidAppBadge.js";
import styles from "./ApplicationBadgeSet.module.css";
import { IosAppBadge } from "./IosAppBadge.js";
import { WebAppBadge } from "./WebAppBadge.js";
import { WindowsAppBadge } from "./WindowsAppBadge.js";

interface Props {
  className?: string;
}

export const ApplicationBadgeSet = ({ className }: Props): JSX.Element => (
  <div className={classNames(styles.root, className)}>
    <WebAppBadge />
    <AndroidAppBadge />
    <IosAppBadge />
    <WindowsAppBadge />
  </div>
);
