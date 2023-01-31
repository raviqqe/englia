import classNames from "classnames";
import { ReactNode } from "react";
import styles from "./Button.module.scss";

interface IProps {
  className?: string;
  icon?: ReactNode;
  children: ReactNode;
  onClick: () => void;
}

export const Button = ({
  className,
  icon,
  children,
  onClick,
}: IProps): JSX.Element => (
  <button className={classNames(styles.button, className)} onClick={onClick}>
    {icon && <span className={styles.icon}>{icon}</span>}
    {children}
  </button>
);
