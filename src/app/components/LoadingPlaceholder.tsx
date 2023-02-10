import classNames from "classnames/bind";
import { ReactNode } from "react";
import { Loading } from "./Loading";
import styles from "./LoadingPlaceholder.module.scss";

const classes = classNames.bind(styles);

interface IProps {
  children: ReactNode;
  loading?: boolean;
}

export const LoadingPlaceholder = ({
  children,
  loading,
}: IProps): JSX.Element => (
  <div>
    <div className={classes("children", { hidden: loading })}>{children}</div>
    <div className={classes("loading", { hidden: !loading })}>
      <Loading />
    </div>
  </div>
);
