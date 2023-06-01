import classNames from "classnames";
import styles from "./HorizontalSeparator.module.scss";

interface Props {
  className?: string;
}

export const HorizontalSeparator = ({ className }: Props): JSX.Element => (
  <div className={classNames(styles.container, className)}>
    <hr className={styles.line} />
    <div className={styles.boxContainer}>
      <div className={styles.box} />
    </div>
    <hr className={styles.line} />
  </div>
);
