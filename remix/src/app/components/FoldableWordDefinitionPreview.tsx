import classNames from "classnames/bind.js";
import { type JSX } from "react";
import styles from "./FoldableWordDefinitionPreview.module.css";
import {
  type Props as ContentProps,
  WordDefinitionPreviewContent,
} from "./WordDefinitionPreviewContent.js";
import { FoldedDetails } from "./client/FoldedDetails.js";

const classes = classNames.bind(styles);

export interface Props extends ContentProps {
  className?: string;
}

export const FoldableWordDefinitionPreview = ({
  className,
  ...rest
}: Props): JSX.Element => (
  <FoldedDetails
    className={classes("container", className)}
    summary={<span className={styles.title}>Learn more...</span>}
  >
    <WordDefinitionPreviewContent className={styles.content} {...rest} />
  </FoldedDetails>
);
