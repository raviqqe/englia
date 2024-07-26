import classNames from "classnames/bind.js";
import { usePathname } from "next/navigation.js";
import { type ReactNode } from "react";
import styles from "./MenuItemContainer.module.scss";
import { Link } from "@remix-run/react";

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
  const path = usePathname();

  return (
    <Link
      aria-disabled={disabled}
      aria-label={name}
      className={classes(
        "container",
        {
          current: path.startsWith(to),
          disabled,
        },
        className,
      )}
      data-tooltip="This feature will be available soon."
      to={disabled ? path : to}
      title={longName ?? name}
    >
      {children}
    </Link>
  );
};
