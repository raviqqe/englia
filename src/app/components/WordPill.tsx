import classNames from "classnames/bind";
import { type ReactNode } from "react";
import styles from "./WordPill.module.scss";

const classes = classNames.bind(styles);

interface Props {
  disabled?: boolean;
  word: string;
  icon: ReactNode;
  onClick: () => void;
}

export const WordPill = ({
  disabled,
  word,
  icon,
  onClick,
}: Props): JSX.Element => (
  <li>
    <button
      className={classes("container", { disabled })}
      disabled={disabled}
      onClick={onClick}
    >
      {word}
      {icon}
    </button>
  </li>
);
