import { type Metadata } from "next";
import Page from "./page.mdx";
import styles from "./page.module.scss";
import { createTitle } from "@/app/utility.js";

export const runtime = "experimental-edge";

export const metadata: Metadata = { title: createTitle("Privacy Policy") };

// https://app.termsfeed.com/wizard/privacy-policy
export default (): JSX.Element => (
  <main className={styles.container}>
    <Page />
  </main>
);
