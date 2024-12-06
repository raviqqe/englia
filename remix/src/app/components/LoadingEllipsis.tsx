import classNames from "classnames";
import { type JSX } from "react";
import styles from "./LoadingEllipsis.module.css";

interface Props {
  className?: string;
}

export const LoadingEllipsis = ({ className }: Props): JSX.Element => (
  <span className={classNames(styles.container, className)}>
    <span>.</span>
    <span>.</span>
    <span>.</span>
  </span>
);
