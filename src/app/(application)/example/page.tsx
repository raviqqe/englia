import { type Metadata } from "next";
import { ExampleGeneration } from "./ExampleGeneration";
import styles from "./page.module.scss";
import { Title } from "@/app/components";
import { createTitle } from "@/app/utilities";

export const metadata: Metadata = { title: createTitle("Examples") };

export default (): JSX.Element => (
  <main className={styles.container}>
    <Title>Examples</Title>
    <div className={styles.content}>
      <ExampleGeneration />
    </div>
  </main>
);
