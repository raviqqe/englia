import { NavLink, PrefetchPageLinks } from "@remix-run/react";
import classNames from "classnames/bind.js";
import { type ReactNode } from "react";
import styles from "./MenuItemContainer.module.scss";

const classes = classNames.bind(styles);

interface Props {
  name: string;
  longName?: string;
  disabled?: boolean;
  to: string;
  children: ReactNode;
  className?: string;
}

export const MenuItemContainer = ({
  name,
  longName,
  disabled,
  to,
  children,
  className,
}: Props): JSX.Element => (
  <NavLink
    aria-disabled={disabled}
    aria-label={name}
    className={classes("container", { disabled }, className)}
    data-tooltip="This feature will be available soon."
    prefetch="render"
    title={longName ?? name}
    to={disabled ? "." : to}
  >
    {children}
    <PrefetchPageLinks page={to} />
  </NavLink>
);
