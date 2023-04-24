import { type Metadata } from "next";
import styles from "./page.module.scss";
import { createTitle } from "@/app/utilities";
import Page from "./page.mdx";

export const metadata: Metadata = { title: createTitle("Terms of Use") };

// https://www.termsofusegenerator.net/
export default (): JSX.Element => (
  <main className={styles.container}>
    <Page />
  </main>
);
