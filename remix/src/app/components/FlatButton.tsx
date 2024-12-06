import classNames from "classnames/bind.js";
import { type JSX, type ReactNode } from "react";
import styles from "./FlatButton.module.css";

const classes = classNames.bind(styles);

interface Props {
  children: ReactNode;
  disabled?: boolean;
  icon?: ReactNode;
  onClick: () => void;
  theme?: "dangerous" | "primary" | "secondary";
}

export const FlatButton = ({
  children,
  disabled,
  icon,
  onClick,
  theme,
}: Props): JSX.Element => (
  <button
    className={classes("button", theme, { disabled })}
    disabled={disabled}
    onClick={onClick}
  >
    {icon && <span className={styles.icon}>{icon}</span>}
    {children}
  </button>
);
