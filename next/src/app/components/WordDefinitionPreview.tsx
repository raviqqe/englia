import classNames from "classnames/bind.js";
import { type ReactNode } from "react";
import styles from "./WordDefinitionPreview.module.css";
import {
  Props as ContentProps,
  WordDefinitionPreviewContent,
} from "./WordDefinitionPreviewContent.jsx";

const classes = classNames.bind(styles);

export interface Props extends ContentProps {
  className?: string;
  title?: ReactNode;
}

export const WordDefinitionPreview = ({
  className,
  title,
  ...rest
}: Props): JSX.Element => (
  <div className={classes("container", className)}>
    {title}
    <WordDefinitionPreviewContent {...rest} />
  </div>
);
