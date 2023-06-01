import styles from "./HorizontalSeparator.module.scss";

export const HorizontalSeparator = (): JSX.Element => (
  <hr className={styles.line}>
    <div className={styles.line} />
  </hr>
);
