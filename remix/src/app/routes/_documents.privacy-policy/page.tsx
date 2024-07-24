import { type Metadata } from "next";
// TODO
//import Page from "./page.mdx";
import styles from "./page.module.scss";
import { createTitle } from "~/app/utility.js";

const Page = (): null => null;

export const metadata: Metadata = { title: createTitle("Privacy Policy") };

// https://app.termsfeed.com/wizard/privacy-policy
export default (): JSX.Element => (
  <main className={styles.container}>
    <Page />
  </main>
);
