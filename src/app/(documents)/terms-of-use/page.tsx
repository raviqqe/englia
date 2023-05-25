import { type Metadata } from "next";
import Page from "./page.mdx.js";
import styles from "./page.module.scss";
import { createTitle } from "@/app/utilities.js";

export const runtime = "edge";

export const metadata: Metadata = { title: createTitle("Terms of Use") };

// https://www.termsofusegenerator.net/
export default (): JSX.Element => (
  <main className={styles.container}>
    <Page />
  </main>
);
