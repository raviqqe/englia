import classNames from "classnames/bind";
import { ReactNode } from "react";
import styles from "./FlatButton.module.scss.js";

const classes = classNames.bind(styles);

interface IProps {
  icon?: ReactNode;
  theme?: "primary" | "secondary";
  children: ReactNode;
  onClick: () => void;
}

export const FlatButton = ({
  icon,
  theme,
  children,
  onClick,
}: IProps): JSX.Element => (
  <button className={classes("button", theme)} onClick={onClick}>
    {icon && <span className={styles.icon}>{icon}</span>}
    {children}
  </button>
);
