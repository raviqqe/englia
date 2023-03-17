import { ReactNode } from "react";
import { SectionTitle } from "./SectionTitle";
import styles from "./Section.module.scss";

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
