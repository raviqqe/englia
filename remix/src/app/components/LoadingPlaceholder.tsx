import classNames from "classnames/bind.js";
import { type JSX, type ReactNode } from "react";
import { Loading } from "./Loading.js";
import styles from "./LoadingPlaceholder.module.css";

const classes = classNames.bind(styles);

interface Props {
  children: ReactNode;
  loading?: boolean;
}

export const LoadingPlaceholder = ({
  children,
  loading,
}: Props): JSX.Element => (
  <div className={styles.container}>
    <div className={classes("children", { hidden: loading })}>{children}</div>
    <Loading className={classes("loading", { hidden: !loading })} />
  </div>
);
