"use client";

import classNames from "classnames/bind.js";
import defaultLink from "next/link.js";
import { usePathname } from "next/navigation.js";
import { memo, type ReactNode } from "react";
import styles from "./MenuItemContainer.module.scss";
import { defaultImport } from "default-import";

const Link = defaultImport(defaultLink);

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
