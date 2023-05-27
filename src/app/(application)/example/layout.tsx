import { ExampleForm } from "./ExampleForm.jsx";
import styles from "./layout.module.scss";
import { GoogleAd } from "@/app/components/client.js";
import { AiBadge, Title } from "@/app/components.js";
import { ReactNode } from "react";

interface Props {
  children?: ReactNode;
  params?: { word?: string };
}

export default ({ children, params }: Props): JSX.Element => (
  <main className={styles.container}>
    <div className={styles.content}>
      <Title badge={<AiBadge />}>
        Examples{params?.word ? `of "${params.word}"` : ""}
      </Title>
      <ExampleForm />
      {children}
    </div>
    <GoogleAd className={styles.ad} />
  </main>
);
