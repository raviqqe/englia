import styles from "./Pronunciation.module.scss";

interface Props {
  pronunciation: string;
  word: string;
  actionable?: boolean;
}

export const Pronunciation = ({ pronunciation }: Props): JSX.Element => (
  <div className={styles.container}>{pronunciation}</div>
);
