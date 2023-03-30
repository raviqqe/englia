import { type ReactNode } from "react";
import styles from "./WordPill.module.scss";
import classNames from "classnames/bind";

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
      disabled={disabled}
      className={classes("container", { disabled })}
      onClick={onClick}
    >
      {word}
      {icon}
    </button>
  </li>
);
