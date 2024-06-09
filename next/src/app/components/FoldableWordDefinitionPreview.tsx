import classNames from "classnames/bind.js";
import { type ReactNode } from "react";
import styles from "./FoldableWordDefinitionPreview.module.css";
import {
  type Props as ContentProps,
  WordDefinitionPreviewContent,
} from "./WordDefinitionPreviewContent.jsx";

const classes = classNames.bind(styles);

export interface Props extends ContentProps {
  className?: string;
  title: ReactNode;
}

export const FoldableWordDefinitionPreview = ({
  className,
  title,
  ...rest
}: Props): JSX.Element => (
  <details className={classes("container", className)} open>
    <summary className={styles.summary}>{title}</summary>
    <WordDefinitionPreviewContent className={styles.content} {...rest} />
  </details>
);
