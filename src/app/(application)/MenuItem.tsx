"use client";

import classNames from "classnames/bind";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ReactNode } from "react";
import styles from "./MenuItem.module.scss";

const classes = classNames.bind(styles);

interface Props {
  className?: string;
  icon: ReactNode;
  name: string;
  longName?: string;
  badge?: ReactNode;
  href: string;
}

export const MenuItem = ({
  className,
  icon,
  name,
  longName,
  badge,
  href,
}: Props): JSX.Element => {
  const path = usePathname();

  return (
    <Link
      aria-label={name}
      className={classes(
        "container",
        { current: path?.startsWith(href) },
        className
      )}
      href={href}
      title={longName ?? name}
    >
      <div className={styles.content}>
        {icon}
        <span className={styles.name}>{name}</span>
      </div>
      {badge && <div className={styles.badge}>{badge}</div>}
    </Link>
  );
};
