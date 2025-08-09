import classNames from "classnames";
import type { JSX, ReactNode } from "react";
import { Title } from "~/app/components/Title.js";
import styles from "./WordDefinitionContainer.module.css";

interface Props {
  children: ReactNode;
  className?: string;
  word: string;
}

export const WordDefinitionContainer = ({
  children,
  className,
  word,
}: Props): JSX.Element => (
  <div className={classNames(styles.root, className)}>
    <Title>Definition of "{word}"</Title>
    {children}
  </div>
);
