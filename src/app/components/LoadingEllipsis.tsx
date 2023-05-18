import classNames from "classnames";
import styles from "./LoadingEllipsis.module.scss.js";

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
