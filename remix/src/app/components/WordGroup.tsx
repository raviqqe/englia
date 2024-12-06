import { type JSX, type ReactNode } from "react";
import { Section } from "./Section.js";
import styles from "./WordGroup.module.css";
import { WordPillList } from "./WordPillList.js";

interface Props {
  children: ReactNode;
  title: string;
}

export const WordGroup = ({ children, title }: Props): JSX.Element => (
  <Section title={title}>
    <div className={styles.words}>
      <WordPillList>{children}</WordPillList>
    </div>
  </Section>
);
