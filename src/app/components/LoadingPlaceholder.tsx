import classNames from "classnames/bind";
import { ReactNode } from "react";
import { Loading } from "./Loading.js";
import styles from "./LoadingPlaceholder.module.scss.js";

const classes = classNames.bind(styles);

interface IProps {
  children: ReactNode;
  loading?: boolean;
}

export const LoadingPlaceholder = ({
  children,
  loading,
}: IProps): JSX.Element => (
  <div className={styles.container}>
    <div className={classes("children", { hidden: loading })}>{children}</div>
    <Loading className={classes("loading", { hidden: !loading })} />
  </div>
);
