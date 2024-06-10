"use client";

import classNames from "classnames/bind.js";
import styles from "./FoldedDetails.module.css";

const classes = classNames.bind(styles);

export interface Props {
  className?: string;
  children: React.ReactNode;
}

export const FoldedDetails = ({ className, children }: Props): JSX.Element => {
  return (
    <details className={classes("container", className)} open>
      {children}
    </details>
  );
};
