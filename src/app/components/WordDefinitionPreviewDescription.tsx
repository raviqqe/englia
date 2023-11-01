import classNames from "classnames/bind.js";
import { type ReactNode } from "react";
import styles from "./WordDefinitionPreview.module.scss";

const classes = classNames.bind(styles);

interface Props {
  description: ReactNode;
  full?: boolean;
}

export const WordDefinitionPreviewDescription = ({
  description,
  full,
}: Props): JSX.Element => (
  <div className={classes("description", { full })}>{description}</div>
);
