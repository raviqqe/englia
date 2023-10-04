import { type ReactNode } from "react";
import styles from "./Layout.module.scss";
import { GoogleAd, SearchBar } from "@/app/components/client.js";

interface Props {
  basePath: string;
  children: ReactNode;
}

export const Layout = ({ basePath, children }: Props): JSX.Element => (
  <main className={styles.container}>
    <SearchBar basePath={basePath} className={styles.searchBar} />
    {children}
    <GoogleAd className={styles.ad} />
  </main>
);
