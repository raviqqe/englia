import { GoogleAd } from "@/app/components/client.js";
import { ExampleGeneration } from "./ExampleGeneration.jsx";
import styles from "./layout.module.scss";
import { AiBadge, Title } from "@/app/components.js";

export default (): JSX.Element => (
  <main className={styles.container}>
    <div className={styles.content}>
      <Title badge={<AiBadge />}>Examples</Title>
      <ExampleGeneration />
    </div>
    <GoogleAd className={styles.ad} />
  </main>
);
