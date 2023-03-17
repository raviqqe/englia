import { type ReactNode } from "react";
import styles from "./Section.module.scss";
import { SectionTitle } from "./SectionTitle";

interface IProps {
  title: ReactNode;
  children: ReactNode;
}

export const Section = ({ title, children }: IProps): JSX.Element => (
  <section className={styles.container}>
    <SectionTitle>{title}</SectionTitle>
    {children}
  </section>
);
