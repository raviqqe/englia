"use client";

import classNames from "classnames/bind.js";
import Link from "next/link.js";
import { usePathname } from "next/navigation.js";
import { ReactNode } from "react";
import styles from "./MenuItem.module.scss";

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
      className={classes("container", { current: path?.startsWith(href) })}
      href={href}
    >
      <div className={styles.content}>
        {icon}
        <span className={styles.name}>{name}</span>
      </div>
    </Link>
  );
};
