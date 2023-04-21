import styles from "./Screenshot.module.scss";

interface Props {
  path: string;
}

export const Screenshot = ({ path }: Props): JSX.Element => (
  <iframe className={styles.container} src={path} title="Screenshot" />
);
