import { MetaFunction } from "@remix-run/react";
import Page from "./page.mdx";
import styles from "./page.module.scss";
import { createTitle, mergeMeta } from "~/app/utility.js";

export const meta: MetaFunction = ({ matches }) =>
  mergeMeta(matches, [{ title: createTitle("Privacy Policy") }]);

// https://app.termsfeed.com/wizard/privacy-policy
export default (): JSX.Element => (
  <main className={styles.container}>
    <Page />
  </main>
);
