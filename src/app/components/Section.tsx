import { type ReactNode } from "react";
import styles from "./Section.module.scss.js";
import { SectionTitle } from "./SectionTitle.js";

interface Props {
  title: ReactNode;
  children: ReactNode;
}

export const Section = ({ title, children }: Props): JSX.Element => (
  <section className={styles.container}>
    <SectionTitle>{title}</SectionTitle>
    {children}
  </section>
);
