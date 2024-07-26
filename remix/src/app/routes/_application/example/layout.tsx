import { Suspense, type ReactNode } from "react";
import { ExampleForm } from "./ExampleForm.js";
import { ExampleTitle } from "./ExampleTitle.js";
import styles from "./layout.module.scss";
import { Loading } from "~/app/components/Loading.js";
import { WelcomeMessage } from "~/app/components/WelcomeMessage.js";
import { GoogleAd } from "~/app/components/client/GoogleAd.js";

interface Props {
  children?: ReactNode;
  params?: { word?: string };
}

export default ({ children }: Props): JSX.Element => (
  <main className={styles.container}>
    <div className={styles.content}>
      <ExampleTitle />
      <WelcomeMessage emoji="📦" title="Examples">
        Experience Englia Examples! Enhance your understanding with AI-generated
        real-world context. Perfect for learners and wordsmiths alike. Elevate
        your language journey today!
      </WelcomeMessage>
      <Suspense fallback={<Loading />}>
        <ExampleForm className={styles.form} />
      </Suspense>
      {children}
    </div>
    <GoogleAd className={styles.ad} />
  </main>
);
