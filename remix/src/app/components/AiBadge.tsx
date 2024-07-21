import classNames from "classnames/bind.js";
import styles from "./AiBadge.module.scss";
import { AiIcon } from "./icons/AiIcon.jsx";

const classes = classNames.bind(styles);

interface Props {
  className?: string;
  flexible?: boolean;
}

export const AiBadge = ({ className, flexible }: Props): JSX.Element => (
  <div
    className={classes("container", className)}
    title="This feature is powered⚡ by AI."
  >
    <AiIcon className={styles.icon} />{" "}
    <span className={classes({ name: flexible })}>AI</span>
  </div>
);
