import classNames from "classnames/bind.js";
import { type JSX, type ReactNode } from "react";
import styles from "./WordDefinitionPreviewDescription.module.css";

const classes = classNames.bind(styles);

interface Props {
  children: ReactNode;
  full?: boolean;
}

export const WordDefinitionPreviewDescription = ({
  children,
  full,
}: Props): JSX.Element => (
  <div className={classes("container", { full })}>{children}</div>
);
