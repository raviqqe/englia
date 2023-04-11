import { type Metadata } from "next";
import { createTitle } from "@/app/utilities";
import styles from "./page.module.scss";
import { Title } from "@/app/components";
import { ExampleGeneration } from "./ExampleGeneration";

export const metadata: Metadata = { title: createTitle("Examples") };

export default (): JSX.Element => (
  <main className={styles.container}>
    <Title>Examples</Title>
    <div className={styles.content}>
      <ExampleGeneration />
    </div>
  </main>
);
