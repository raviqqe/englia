import classNames from "classnames/bind";
import { type ReactNode } from "react";
import styles from "./WordPillButton.module.scss.js";

const classes = classNames.bind(styles);

interface Props {
  disabled?: boolean;
  word: string;
  icon: ReactNode;
  onClick: () => void;
}

export const WordPillButton = ({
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
