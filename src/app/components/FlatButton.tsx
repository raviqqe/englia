import classNames from "classnames/bind.js";
import { type ReactNode } from "react";
import styles from "./FlatButton.module.scss";

const classes = classNames.bind(styles);

interface Props {
  disabled?: boolean;
  icon?: ReactNode;
  theme?: "primary" | "secondary" | "dangerous";
  children: ReactNode;
  onClick: () => void;
}

export const FlatButton = ({
  disabled,
  icon,
  theme,
  children,
  onClick,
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
