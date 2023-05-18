import classNames from "classnames";
import { type ReactNode } from "react";
import styles from "./Headline.module.scss.js";
import { headlineFont } from "./utilities.js";

interface Props {
  className?: string;
  children: ReactNode;
}

export const Headline = ({ className, children }: Props): JSX.Element => (
  <h2
    className={classNames(styles.container, headlineFont.className, className)}
  >
    {children}
  </h2>
);
