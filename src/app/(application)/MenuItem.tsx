"use client";

import classNames from "classnames/bind";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ReactNode } from "react";
import styles from "./MenuItem.module.scss";

const classes = classNames.bind(styles);

interface Props {
  icon: ReactNode;
  name: string;
  longName?: string;
  href: string;
}

export const MenuItem = ({
  icon,
  name,
  longName,
  href,
}: Props): JSX.Element => {
  const path = usePathname();

  return (
    <Link
      aria-label={name}
      className={classes("container", { current: path?.startsWith(href) })}
      href={href}
      title={longName ?? name}
    >
      <div className={styles.content}>
        {icon}
        <span className={styles.name}>{name}</span>
      </div>
    </Link>
  );
};
