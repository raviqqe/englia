import { type JSX, type ReactNode } from "react";
import styles from "./Section.module.css";
import { SectionTitle } from "./SectionTitle.js";

interface Props {
  children: ReactNode;
  title: ReactNode;
}

export const Section = ({ children, title }: Props): JSX.Element => (
  <section className={styles.container}>
    <SectionTitle>{title}</SectionTitle>
    {children}
  </section>
);
