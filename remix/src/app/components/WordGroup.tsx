import { type JSX, type ReactNode } from "react";
import { Section } from "./Section.js";
import styles from "./WordGroup.module.css";

interface Props {
  children: ReactNode;
  title: string;
}

export const WordGroup = ({ children, title }: Props): JSX.Element => (
  <Section title={title}>
    <div className={styles.words}>{children}</div>
  </Section>
);
