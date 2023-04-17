import classNames from "classnames/bind";
import { type ReactNode } from "react";
import styles from "./PillButton.module.scss";

const classes = classNames.bind(styles);

interface Props {
  disabled?: boolean;
  icon?: ReactNode;
  children: ReactNode;
  onClick: () => void;
}

export const PillButton = ({
  disabled,
  icon,
  children,
  onClick,
}: Props): JSX.Element => (
  <button
    className={classes("container", { disabled })}
    disabled={disabled}
    onClick={onClick}
  >
    {icon}
    {children}
  </button>
);
