import Link from "next/link";
import styles from "./WordLink.module.scss";

interface IProps {
  children: string;
}

export const WordLink = ({ children }: IProps): JSX.Element => (
  <Link className={styles.link} href={`/definition/${children}`}>
    {children}
  </Link>
);
