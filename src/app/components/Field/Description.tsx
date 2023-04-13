import styles from "./Description.module.scss";

export const Description = ({ children }: Props): JSX.Element => (
  <p className={styles.container}>{children}</p>
);
