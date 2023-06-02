import { type ReactNode } from "react";
import { ExampleForm } from "./ExampleForm.jsx";
import { ExampleTitle } from "./ExampleTitle.jsx";
import styles from "./layout.module.scss";
import { GoogleAd } from "@/app/components/client.js";

interface Props {
  children?: ReactNode;
  params?: { word?: string };
}

export default ({ children }: Props): JSX.Element => (
  <main className={styles.container}>
    <div className={styles.content}>
      <ExampleTitle />
      <ExampleForm className={styles.form} />
      {children}
    </div>
    <GoogleAd className={styles.ad} />
  </main>
);
