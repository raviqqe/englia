"use client";

import classNames from "classnames/bind";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { memo, type ReactNode } from "react";
import styles from "./MenuItemContainer.module.scss.js";

const classes = classNames.bind(styles);

interface Props {
  name: string;
  longName?: string;
  href: string;
  children: ReactNode;
}

export const MenuItemContainer = memo(
  ({ name, longName, href, children }: Props): JSX.Element => {
    const path = usePathname();

    return (
      <Link
        aria-label={name}
        className={classes("container", { current: path?.startsWith(href) })}
        href={href}
        title={longName ?? name}
      >
        {children}
      </Link>
    );
  }
);
MenuItemContainer.displayName = "MenuItemContainer";
