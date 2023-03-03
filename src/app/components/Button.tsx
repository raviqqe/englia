import classNames from "classnames/bind.js";
import { type ReactNode } from "react";
import styles from "./Button.module.scss";

const classes = classNames.bind(styles);

interface IProps {
  icon?: ReactNode;
  theme?: "primary" | "secondary" | "dangerous";
  disabled?: boolean;
  children: ReactNode;
  onClick: () => void;
}

export const Button = ({
  icon,
  theme,
  disabled,
  children,
  onClick,
}: IProps): JSX.Element => (
  <button
    aria-disabled={disabled}
    className={classes({ button: true, disabled }, theme)}
    onClick={disabled ? undefined : onClick}
  >
    {icon && <span className={styles.icon}>{icon}</span>}
    {children}
  </button>
);
