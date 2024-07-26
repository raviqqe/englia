import classNames from "classnames/bind.js";
import { type ReactNode } from "react";
import styles from "./MenuItemContainer.module.scss";
import { Link, useLocation } from "@remix-run/react";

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
}: Props): JSX.Element => {
  const { pathname } = useLocation();

  return (
    <Link
      aria-disabled={disabled}
      aria-label={name}
      className={classes(
        "container",
        {
          current: pathname.startsWith(to),
          disabled,
        },
        className,
      )}
      data-tooltip="This feature will be available soon."
      to={disabled ? pathname : to}
      title={longName ?? name}
    >
      {children}
    </Link>
  );
};
