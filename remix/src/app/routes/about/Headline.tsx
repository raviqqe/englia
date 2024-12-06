import "@fontsource-variable/montserrat";
import classNames from "classnames";
import { type JSX, type ReactNode } from "react";
import styles from "./Headline.module.scss";

interface Props {
  children: ReactNode;
  className?: string;
}

export const Headline = ({ children, className }: Props): JSX.Element => (
  <h2 className={classNames(styles.container, className)}>{children}</h2>
);
