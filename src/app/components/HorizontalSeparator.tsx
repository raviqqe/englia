import styles from "./HorizontalSeparator.module.scss";

interface Props {
  className?: string;
}

export const HorizontalSeparator = ({ className }: Props): JSX.Element => (
  <div className={className}>
    <hr className={styles.line} />
    <div className={styles.line} />
  </div>
);
