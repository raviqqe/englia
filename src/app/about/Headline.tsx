import classNames from "classnames";
import { type ReactNode } from "react";
import styles from "./Headline.module.scss";
import { headlineFont } from "./utilities";

interface Props {
  children: ReactNode;
}

export const Headline = ({ children }: Props): JSX.Element => (
  <h2 className={classNames(styles.container, headlineFont.className)}>
    {children}
  </h2>
);
