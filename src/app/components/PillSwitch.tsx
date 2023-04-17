import classNames from "classnames/bind";
import { type ReactNode } from "react";
import styles from "./PillSwitch.module.scss";

const classes = classNames.bind(styles);

interface Props {
  icon?: ReactNode;
  children: ReactNode;
  value?: boolean;
  onChange: (on: boolean) => void;
}

export const PillSwitch = ({
  icon,
  children,
  value,
  onChange: onClick,
}: Props): JSX.Element => (
  <button
    className={classes("container", { on: value })}
    disabled={disabled}
    onClick={onClick}
  >
    {icon}
    {children}
  </button>
);
