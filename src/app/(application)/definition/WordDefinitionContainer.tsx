import { type ReactNode } from "react";
import styles from "./WordDefinitionContainer.module.scss";
import { Title } from "@/app/components/Title.jsx";

interface Props {
  children: ReactNode;
  word: string;
}

export const WordDefinitionContainer = ({
  children,
  word,
}: Props): JSX.Element => (
  <div className={styles.contaiiner}>
    <Title>Definition of "{word}"</Title>
    {children}
  </div>
);
