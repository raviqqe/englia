import { type Metadata } from "next";
import { ExampleGeneration } from "./ExampleGeneration";
import styles from "./page.module.scss";
import { AiBadge, Title } from "@/app/components";
import { createTitle } from "@/app/utilities";

export const runtime = "edge";

export const metadata: Metadata = { title: createTitle("Examples") };

export default (): JSX.Element => (
  <main className={styles.container}>
    <Title badge={<AiBadge />}>Examples</Title>
    <ExampleGeneration />
  </main>
);
