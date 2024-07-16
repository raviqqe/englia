import { type ReactNode } from "react";
import styles from "./Section.module.css";
import { SectionTitle } from "./SectionTitle.jsx";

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
