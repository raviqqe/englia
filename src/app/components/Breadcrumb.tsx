import Link from "next/link";
import styles from "./Breadcrumb.module.scss";

interface IProps {
  href: string;
  children: string;
}

export const Breadcrumb = ({ href, children }: IProps): JSX.Element => (
  <Link className={styles.link} href={href}>
    {children}
  </Link>
);
