import classNames from "classnames/bind.js";
import { type ReactNode } from "react";
import styles from "./FoldableWordDefinitionPreview.module.css";
import {
  Props as ContentProps,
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
    <div className={classes("content", { details: true })}>
      <WordDefinitionPreviewContent className={styles.content} {...rest} />
    </div>
  </details>
);
