"use client";

import classNames from "classnames/bind.js";
import type { ButtonHTMLAttributes, JSX, ReactNode } from "react";
import styles from "./Button.module.css";

const classes = classNames.bind(styles);

interface Props {
  children: ReactNode;
  className?: string;
  disabled?: boolean;
  icon?: ReactNode;
  onClick?: () => void;
  theme?: "dangerous" | "primary" | "secondary";
  type?: ButtonHTMLAttributes<unknown>["type"];
}

export const Button = ({
  children,
  className,
  disabled,
  icon,
  onClick,
  theme,
  type,
}: Props): JSX.Element => (
  <button
    className={classes("button", { disabled }, theme, className)}
    disabled={disabled}
    onClick={
      onClick &&
      ((event) => {
        event.preventDefault();
        onClick();
      })
    }
    type={type ?? "button"}
  >
    {icon && <span className={styles.icon}>{icon}</span>}
    {children}
  </button>
);
