import classNames from "classnames";
import { type ReactNode } from "react";
import styles from "./WordDefinitionPreviewDescription.module.scss";

interface Props {
  description: ReactNode;
  full?: boolean;
}

export const WordDefinitionPreviewDescription = ({
  description,
  full,
}: Props): JSX.Element => (
  <div className={classNames(styles.container, { full })}>{description}</div>
);
