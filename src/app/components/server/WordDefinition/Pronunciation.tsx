import styles from "./Pronunciation.module.scss";

interface IProps {
  pronunciation: string;
  word: string;
}

export const Pronunciation = ({ word, pronunciation }: IProps): JSX.Element => (
  <div className={styles.container}>{pronunciation}</div>
);
