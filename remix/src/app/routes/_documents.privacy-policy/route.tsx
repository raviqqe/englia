import { type JSX } from "react";
import { type MetaFunction } from "react-router";
import Page from "./page.mdx";
import styles from "./route.module.css";
import { createTitle, mergeMeta } from "~/app/utility.js";

export const meta: MetaFunction = ({ matches }) =>
  mergeMeta(matches, [{ title: createTitle("Privacy Policy") }]);

// https://app.termsfeed.com/wizard/privacy-policy
export default (): JSX.Element => (
  <main className={styles.container}>
    <Page />
  </main>
);
