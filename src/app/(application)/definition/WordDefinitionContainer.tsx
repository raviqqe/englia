import classNames from "classnames";
import { type ReactNode } from "react";
import styles from "./WordDefinitionContainer.module.scss";
import { Title } from "@/app/components/Title.jsx";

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
  <div className={classNames(styles.container, className)}>
    <Title>Definition of "{word}"</Title>
    {children}
  </div>
);
