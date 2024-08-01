import { Suspense } from "react";
import { ExampleForm } from "./ExampleForm.js";
import { ExampleTitle } from "./ExampleTitle.js";
import styles from "./route.module.scss";
import { Loading } from "~/app/components/Loading.js";
import { WelcomeMessage } from "~/app/components/WelcomeMessage.js";
import { GoogleAd } from "~/app/components/client/GoogleAd.js";
import { MetaFunction, Outlet } from "@remix-run/react";
import { createTitle, mergeMeta } from "~/app/utility.js";

export const meta: MetaFunction = ({ matches }) =>
  mergeMeta(matches, [{ title: createTitle("Examples") }]);

export default (): JSX.Element => {
  return (
    <main className={styles.container}>
      <div className={styles.content}>
        <ExampleTitle />
        <WelcomeMessage emoji="📦" title="Examples">
          Experience Englia Examples! Enhance your understanding with
          AI-generated real-world context. Perfect for learners and wordsmiths
          alike. Elevate your language journey today!
        </WelcomeMessage>
        <Suspense fallback={<Loading />}>
          <ExampleForm className={styles.form} />
        </Suspense>
        <Outlet />
      </div>
      <GoogleAd className={styles.ad} />
    </main>
  );
};
