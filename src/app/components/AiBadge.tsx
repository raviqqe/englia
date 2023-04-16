import classNames from "classnames";
import styles from "./AiBadge.module.scss";
import { AiIcon } from "./icons";

interface Props {
  className?: string;
}

export const AiBadge = ({ className }: Props): JSX.Element => (
  <div className={classNames(styles.container, className)}>
    <AiIcon className={styles.icon} /> AI
  </div>
);
