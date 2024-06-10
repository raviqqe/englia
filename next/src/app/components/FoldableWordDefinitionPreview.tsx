import classNames from "classnames/bind.js";
import styles from "./FoldableWordDefinitionPreview.module.css";
import {
  type Props as ContentProps,
  WordDefinitionPreviewContent,
} from "./WordDefinitionPreviewContent.jsx";
import { FoldedDetails } from "./client/FoldedDetails.jsx";

const classes = classNames.bind(styles);

export interface Props extends ContentProps {
  className?: string;
}

export const FoldableWordDefinitionPreview = ({
  className,
  ...rest
}: Props): JSX.Element => (
  <FoldedDetails className={classes("container", className)}>
    <summary>
      <span className={styles.title}>Learn more...</span>
    </summary>
    <WordDefinitionPreviewContent className={styles.content} {...rest} />
  </FoldedDetails>
);
