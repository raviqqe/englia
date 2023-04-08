import { ReactNode } from "react";
import styles from "./BooleanStatus.module.scss";
import classNames from "classnames/bind";
import { FaCheckCircle, FaRegTimesCircle } from "react-icons/fa";

const classes = classNames.bind(styles);

interface Props {
  enabled: boolean;
  children: ReactNode;
}

export const BooleanStatus = ({ enabled, children }: Props): JSX.Element => (
  <div className={classes("container", { enabled })}>
    {enabled ? <FaCheckCircle /> : <FaRegTimesCircle />}
    {children}
  </div>
);
