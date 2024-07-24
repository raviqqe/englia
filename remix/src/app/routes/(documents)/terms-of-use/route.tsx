import Page from "./page.mdx";
import styles from "./page.module.scss";
import { createTitle, mergeMeta } from "~/app/utility.js";
import { MetaFunction } from "@remix-run/react";

const Page = (): null => null;

export const meta: MetaFunction = ({ matches }) =>
  mergeMeta(matches, [{ title: createTitle("Terms of Use") }]);

// https://www.termsofusegenerator.net/
export default (): JSX.Element => (
  <main className={styles.container}>
    <Page />
  </main>
);
