import { type Metadata } from "next";
import styles from "./page.module.scss.js";
import { AiBadge, Loading, Title } from "@/app/components.js";
import { createTitle } from "@/app/utilities.js";

const title = "Synonyms";

export const metadata: Metadata = { title: createTitle(title) };

export default (): JSX.Element => (
  <main className={styles.container}>
    <Title badge={<AiBadge />}>{title}</Title>
    <Loading />
  </main>
);
