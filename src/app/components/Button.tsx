import classNames from "classnames/bind";
import { ReactNode } from "react";
import styles from "./Button.module.scss";

const classes = classNames.bind(styles);

interface IProps {
  className?: string;
  icon?: ReactNode;
  disabled?: boolean;
  children: ReactNode;
  onClick: () => void;
}

export const Button = ({
  className,
  icon,
  disabled,
  children,
  onClick,
}: IProps): JSX.Element => (
  <button
    className={classes({ button: true, disabled }, className)}
    onClick={disabled ? undefined : onClick}
  >
    {icon && <span className={styles.icon}>{icon}</span>}
    {children}
  </button>
);
