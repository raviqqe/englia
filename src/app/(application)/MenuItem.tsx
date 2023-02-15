"use client";

import classNames from "classnames/bind";
import Link from "next/link";
import { ReactNode } from "react";
import styles from "./MenuItem.module.scss";
import { usePathname } from "next/navigation";

const classes = classNames.bind(styles);

interface IProps {
  icon: ReactNode;
  name: string;
  href: string;
}

export const MenuItem = ({ icon, name, href }: IProps): JSX.Element => {
  const path = usePathname();

  return (
    <Link
      aria-label={name}
      className={classes("container", {
        active: path?.startsWith(href),
      })}
      href={href}
    >
      <div className={styles.content}>
        {icon}
        <span className={styles.name}>{name}</span>
      </div>
    </Link>
  );
};
