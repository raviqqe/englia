import { Title } from "@/app/components/Title.jsx";
import styles from "./WordDefinitionContent.module.scss";
import { ReactNode } from "react";

interface Props {
  children: ReactNode;
  word: string;
}

export const WordDefinitionContainer = ({ children, word }: Props) => (
  <div className={styles.contaiiner}>
    <Title>Definition of "{word}"</Title>
    {children}
  </div>
);
