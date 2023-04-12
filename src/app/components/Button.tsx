import classNames from "classnames/bind";
import { type ReactNode, type ButtonHTMLAttributes } from "react";
import styles from "./Button.module.scss";

const classes = classNames.bind(styles);

interface Props {
  icon?: ReactNode;
  theme?: "primary" | "secondary" | "dangerous";
  disabled?: boolean;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
  type?: ButtonHTMLAttributes<unknown>["type"];
}

export const Button = ({
  icon,
  theme,
  disabled,
  className,
  children,
  onClick,
  type,
}: Props): JSX.Element => (
  <button
    aria-disabled={disabled}
    className={classes({ button: true, disabled }, theme, className)}
    onClick={
      disabled || !onClick
        ? undefined
        : (event) => {
            event.preventDefault();
            onClick();
          }
    }
    type={type ?? "button"}
  >
    {icon && <span className={styles.icon}>{icon}</span>}
    {children}
  </button>
);
