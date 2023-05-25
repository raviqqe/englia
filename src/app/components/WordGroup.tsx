import { type ReactNode } from "react";
import { Section } from "./Section.jsx";
import styles from "./WordGroup.module.scss";
import { WordPillSet } from "./WordPillSet.jsx";

interface Props {
  title: string;
  children: ReactNode;
}

export const WordGroup = ({ title, children }: Props): JSX.Element => (
  <Section title={title}>
    <div className={styles.words}>
      <WordPillSet>{children}</WordPillSet>
    </div>
  </Section>
);
