import Page from "./page.mdx";
import styles from "./route.module.css";
import { createTitle, mergeMeta } from "~/app/utility.js";
import { MetaFunction } from "@remix-run/react";

export const meta: MetaFunction = ({ matches }) =>
  mergeMeta(matches, [{ title: createTitle("Terms of Use") }]);

// https://www.termsofusegenerator.net/
export default (): JSX.Element => (
  <main className={styles.container}>
    <Page />
  </main>
);
