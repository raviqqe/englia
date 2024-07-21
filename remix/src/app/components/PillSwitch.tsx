import classNames from "classnames/bind.js";
import { type ReactNode } from "react";
import styles from "./PillSwitch.module.scss";

const classes = classNames.bind(styles);

interface Props {
  className?: string;
  children: ReactNode;
  value: boolean;
  onChange: (value: boolean) => void;
  disabled?: boolean;
  highlighted?: boolean;
  title?: string;
}

export const PillSwitch = ({
  className,
  children,
  value,
  onChange,
  disabled,
  highlighted,
  title,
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
