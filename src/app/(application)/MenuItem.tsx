import Link from "next/link";
import { ReactNode } from "react";
import styles from "./MenuItem.module.scss";

interface IProps {
  icon: ReactNode;
  name: string;
  href: string;
}

export const MenuItem = ({ icon, name, href }: IProps): JSX.Element => (
  <Link aria-label={name} className={styles.container} href={href}>
    <div className={styles.content}>
      {icon}
      <span className={styles.name}>{name}</span>
    </div>
  </Link>
);
