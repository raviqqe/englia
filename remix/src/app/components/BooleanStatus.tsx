import classNames from "classnames/bind.js";
import { type JSX } from "react";
import { FaCheckCircle, FaRegTimesCircle } from "react-icons/fa";
import styles from "./BooleanStatus.module.css";

const classes = classNames.bind(styles);

interface Props {
  disabledText: string;
  enabled: boolean;
  enabledText: string;
}

export const BooleanStatus = ({
  disabledText,
  enabled,
  enabledText,
}: Props): JSX.Element => (
  <div className={classes("container", { enabled })}>
    <div className={styles.icon}>
      {enabled ? <FaCheckCircle /> : <FaRegTimesCircle />}
    </div>
    {enabled ? enabledText : disabledText}
  </div>
);
