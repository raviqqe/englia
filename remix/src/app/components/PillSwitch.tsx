import classNames from "classnames/bind.js";
import { type JSX, type ReactNode } from "react";
import styles from "./PillSwitch.module.css";

const classes = classNames.bind(styles);

interface Props {
  children: ReactNode;
  className?: string;
  disabled?: boolean;
  highlighted?: boolean;
  onChange: (value: boolean) => void;
  title?: string;
  value: boolean;
}

export const PillSwitch = ({
  children,
  className,
  disabled,
  highlighted,
  onChange,
  title,
  value,
}: Props): JSX.Element => (
  <button
    className={classes(
      "container",
      { disabled, highlighted, on: value },
      className,
    )}
    disabled={disabled}
    onClick={() => onChange(!value)}
    title={title}
  >
    {children}
  </button>
);
