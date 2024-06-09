import classNames from "classnames/bind.js";
import styles from "./WordDefinitionPreview.module.css";
import {
  type Props as ContentProps,
  WordDefinitionPreviewContent,
} from "./WordDefinitionPreviewContent.jsx";

const classes = classNames.bind(styles);

export interface Props extends ContentProps {
  className?: string;
}

export const WordDefinitionPreview = ({
  className,
  ...rest
}: Props): JSX.Element => (
  <div className={classes("container", className)}>
    <WordDefinitionPreviewContent {...rest} />
  </div>
);
