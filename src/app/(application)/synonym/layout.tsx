import { type Metadata } from "next";
import styles from "./layout.module.scss";
import { AiBadge, Title } from "@/app/components";
import { createTitle } from "@/app/utilities";
import { ReactNode } from "react";
import { SearchBar } from "@/app/components/client";

const title = "Synonyms";

export const metadata: Metadata = { title: createTitle(title) };

interface Props {
  children: ReactNode;
}

export default ({ children }: Props): JSX.Element => (
  <main className={styles.container}>
    <SearchBar basePath="/synonym" />
    <Title badge={<AiBadge />}>{title}</Title>
    {children}
  </main>
);
