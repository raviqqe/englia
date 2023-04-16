import classNames from "classnames";
import { AiIcon } from "./icons";
import styles from "./AiBadge.module.scss";

interface Props {
  className?: string;
}

export const AiBadge = ({ className }: Props): JSX.Element => (
  <div className={classNames(styles.container, className)}>
    <AiIcon className={styles.icon} /> AI
  </div>
);
