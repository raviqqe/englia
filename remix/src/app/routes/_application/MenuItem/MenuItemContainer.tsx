import { NavLink, PrefetchPageLinks } from "@remix-run/react";
import classNames from "classnames/bind.js";
import { type ReactNode } from "react";
import styles from "./MenuItemContainer.module.scss";

const classes = classNames.bind(styles);

interface Props {
  children: ReactNode;
  className?: string;
  disabled?: boolean;
  longName?: string;
  name: string;
  to: string;
}

export const MenuItemContainer = ({
  children,
  className,
  disabled,
  longName,
  name,
  to,
}: Props): JSX.Element => (
  <NavLink
    aria-disabled={disabled}
    aria-label={name}
    className={classes("container", { disabled }, className)}
    data-tooltip="This feature will be available soon."
    title={longName ?? name}
    to={disabled ? "." : to}
  >
    {children}
    <PrefetchPageLinks page={to} />
  </NavLink>
);
