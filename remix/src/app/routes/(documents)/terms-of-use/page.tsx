import { type Metadata } from "next";
// TODO
//import Page from "./page.mdx";
import styles from "./page.module.scss";
import { createTitle } from "~/app/utility.js";

const Page = (): null => null;

export const metadata: Metadata = { title: createTitle("Terms of Use") };

// https://www.termsofusegenerator.net/
export default (): JSX.Element => (
  <main className={styles.container}>
    <Page />
  </main>
);
