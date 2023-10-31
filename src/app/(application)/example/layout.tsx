import { type ReactNode } from "react";
import { ExampleForm } from "./ExampleForm.jsx";
import { ExampleTitle } from "./ExampleTitle.jsx";
import styles from "./layout.module.scss";
import { WelcomeMessage } from "@/app/components/WelcomeMessage.jsx";
import { GoogleAd } from "@/app/components/client/GoogleAd.jsx";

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
      <ExampleForm className={styles.form} />
      {children}
    </div>
    <GoogleAd className={styles.ad} />
  </main>
);
