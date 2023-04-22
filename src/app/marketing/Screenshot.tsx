import styles from "./Screenshot.module.scss";

interface Props {
  path: string;
}

export const Screenshot = ({ path }: Props): JSX.Element => (
  <div className={styles.container}>
    <iframe className={styles.frame} src={path} title="Screenshot" />
  </div>
);
