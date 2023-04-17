import classNames from "classnames/bind";
import { type ReactNode } from "react";
import styles from "./PillSwitch.module.scss";

const classes = classNames.bind(styles);

interface Props {
  className?: string;
  children: ReactNode;
  value: boolean;
  onChange: (value: boolean) => void;
}

export const PillSwitch = ({
  className,
  children,
  value,
  onChange,
}: Props): JSX.Element => (
  <button
    className={classes("container", { on: value }, className)}
    onClick={() => onChange(!value)}
  >
    {children}
  </button>
);
