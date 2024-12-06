import classNames from "classnames";
import { type JSX, type ReactNode } from "react";
import styles from "./WordDefinitionContainer.module.scss";
import { Title } from "~/app/components/Title.js";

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
  <div className={classNames(styles.content, className)}>
    <Title>Definition of "{word}"</Title>
    {children}
  </div>
);
