import classNames from "classnames/bind.js";
import { type JSX, type ReactNode } from "react";
import styles from "./WordPillButton.module.css";

const classes = classNames.bind(styles);

interface Props {
  disabled?: boolean;
  icon: ReactNode;
  onClick: () => void;
  word: string;
}

export const WordPillButton = ({
  disabled,
  icon,
  onClick,
  word,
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
