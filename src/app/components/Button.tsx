import classNames from "classnames/bind";
import { type ReactNode } from "react";
import styles from "./Button.module.scss";

const classes = classNames.bind(styles);

interface Props {
  icon?: ReactNode;
  theme?: "primary" | "secondary" | "dangerous";
  disabled?: boolean;
  className?: string;
  children: ReactNode;
  onClick: () => void;
}

export const Button = ({
  icon,
  theme,
  disabled,
  className,
  children,
  onClick,
}: Props): JSX.Element => (
  <button
    aria-disabled={disabled}
    className={classes({ button: true, disabled }, theme, className)}
    onClick={
      disabled
        ? undefined
        : (event) => {
            event.preventDefault();
            onClick?.();
          }
    }
  >
    {icon && <span className={styles.icon}>{icon}</span>}
    {children}
  </button>
);
