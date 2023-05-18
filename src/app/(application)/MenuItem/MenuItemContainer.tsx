"use client";

import classNames from "classnames/bind";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ReactNode } from "react";
import styles from "./MenuItemContainer.module.scss.js";

const classes = classNames.bind(styles);

interface Props {
  name: string;
  longName?: string;
  disabled?: boolean;
  href: string;
  children: ReactNode;
}

export const MenuItemContainer = ({
  name,
  longName,
  disabled,
  href,
  children,
}: Props): JSX.Element => {
  // TODO Remove ||.
  const path = usePathname() || "/";

  return (
    <Link
      aria-disabled={disabled}
      aria-label={name}
      className={classes("container", {
        current: path.startsWith(href),
        disabled,
      })}
      data-tooltip="This feature will be available soon."
      href={disabled ? path : href}
      title={longName ?? name}
    >
      {children}
    </Link>
  );
};
