"use client";

import classNames from "classnames/bind.js";
import { defaultImport } from "default-import";
import defaultLink from "next/link.js";
import { usePathname } from "next/navigation.js";
import { type ReactNode } from "react";
import styles from "./MenuItemContainer.module.scss";

const Link = defaultImport(defaultLink);

const classes = classNames.bind(styles);

interface Props {
  name: string;
  longName?: string;
  disabled?: boolean;
  href: string;
  children: ReactNode;
  className?: string;
}

export const MenuItemContainer = ({
  name,
  longName,
  disabled,
  href,
  children,
  className,
}: Props): JSX.Element => {
  const path = usePathname();

  return (
    <Link
      aria-disabled={disabled}
      aria-label={name}
      className={classes(
        "container",
        {
          current: path.startsWith(href),
          disabled,
        },
        className,
      )}
      data-tooltip="This feature will be available soon."
      href={disabled ? path : href}
      title={longName ?? name}
    >
      {children}
    </Link>
  );
};
