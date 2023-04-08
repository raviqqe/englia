import classNames from "classnames/bind";
import { type ReactNode } from "react";
import { FaCheckCircle, FaRegTimesCircle } from "react-icons/fa";
import styles from "./BooleanStatus.module.scss";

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
