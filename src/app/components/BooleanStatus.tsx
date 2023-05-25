import classNames from "classnames/bind.js";
import { FaCheckCircle, FaRegTimesCircle } from "react-icons/fa/index.esm.js";
import styles from "./BooleanStatus.module.scss";

const classes = classNames.bind(styles);

interface Props {
  enabled: boolean;
  enabledText: string;
  disabledText: string;
}

export const BooleanStatus = ({
  enabled,
  enabledText,
  disabledText,
}: Props): JSX.Element => (
  <div className={classes("container", { enabled })}>
    <div className={styles.icon}>
      {enabled ? <FaCheckCircle /> : <FaRegTimesCircle />}
    </div>
    {enabled ? enabledText : disabledText}
  </div>
);
