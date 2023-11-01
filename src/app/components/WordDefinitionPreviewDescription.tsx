import classNames from "classnames";
import { type ReactNode } from "react";
import styles from "./WordDefinitionPreviewDescription.module.scss";

interface Props {
  children: ReactNode;
  full?: boolean;
}

export const WordDefinitionPreviewDescription = ({
  children,
  full,
}: Props): JSX.Element => (
  <div className={classNames(styles.container, { full })}>{children}</div>
);
