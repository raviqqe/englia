import type { JSX } from "react";
import type { MetaFunction } from "react-router";
import { createTitle, mergeMeta } from "~/app/utility.js";
import Page from "./page.mdx";
import styles from "./route.module.css";

export const meta: MetaFunction = ({ matches }) =>
  mergeMeta(matches, [{ title: createTitle("Privacy Policy") }]);

// https://app.termsfeed.com/wizard/privacy-policy
export default (): JSX.Element => (
  <main className={styles.root}>
    <Page />
  </main>
);
