import { type Metadata } from "next";
import { type ReactNode } from "react";
import styles from "./layout.module.scss";
import { SearchBar } from "@/app/components/client";
import { createTitle } from "@/app/utilities";
import { GoogleAd } from "@/app/components";

export const metadata: Metadata = { title: createTitle("Synonyms") };

interface Props {
  children: ReactNode;
}

export default ({ children }: Props): JSX.Element => (
  <main className={styles.container}>
    <SearchBar basePath="/synonym" className={styles.searchBar} />
    {children}
    <GoogleAd className={styles.ad} />
  </main>
);
