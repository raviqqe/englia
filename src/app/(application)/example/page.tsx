import { type Metadata } from "next";
import { ExampleGeneration } from "./ExampleGeneration.jsx";
import styles from "./page.module.scss";
import { AiBadge, Title } from "@/app/components.js";
import { createTitle } from "@/app/utilities.js";

export const runtime = "nodejs";

export const metadata: Metadata = { title: createTitle("Examples") };

export default (): JSX.Element => (
  <main className={styles.container}>
    <Title badge={<AiBadge />}>Examples</Title>
    <ExampleGeneration />
  </main>
);
