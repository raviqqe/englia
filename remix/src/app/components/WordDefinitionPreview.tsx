import classNames from "classnames/bind.js";
import { type JSX } from "react";
import styles from "./WordDefinitionPreview.module.css";
import {
  type Props as ContentProps,
  WordDefinitionPreviewContent,
} from "./WordDefinitionPreviewContent.js";

const classes = classNames.bind(styles);

export interface Props extends ContentProps {
  className?: string;
}

export const WordDefinitionPreview = ({
  className,
  ...rest
}: Props): JSX.Element => (
  <WordDefinitionPreviewContent
    className={classes("container", className)}
    {...rest}
  />
);
