import Link from "next/link";
import styles from "./TextLink.module.scss";

interface IProps {
  children: string;
}

export const TextLink = ({ children }: IProps): JSX.Element => (
  <Link className={styles.link} href={`/definition/${children}`}>
    {children}
  </Link>
);
