import { type JSX, Suspense } from "react";
import { type MetaFunction, useSearchParams } from "react-router";
import { ExampleForm } from "./ExampleForm.js";
import { ExampleList } from "./ExampleList.js";
import { ExampleTitle } from "./ExampleTitle.js";
import styles from "./route.module.scss";
import { Loading } from "~/app/components/Loading.js";
import { WelcomeMessage } from "~/app/components/WelcomeMessage.js";
import { WordNotFoundMessage } from "~/app/components/WordNotFoundMessage.js";
import { GoogleAd } from "~/app/components/client/GoogleAd.js";
import { useAsyncMemo } from "~/app/hooks/async-memo.js";
import { createTitle, mergeMeta } from "~/app/utility.js";
import { clientApiClient } from "~/main/client/client-api-client.js";

export const meta: MetaFunction = ({ location, matches }) => {
  const word = new URLSearchParams(location.search).get("word");

  return mergeMeta(matches, [
    { title: createTitle(word ? `Examples of "${word}"` : "Examples") },
  ]);
};

export default (): JSX.Element => {
  const [parameters] = useSearchParams();
  const word = parameters.get("word") ?? "";
  const definition = useAsyncMemo(
    () => clientApiClient.findSimpleWordDefinition(word),
    [word],
  );

  return (
    <main className={styles.barLessContainer}>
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
        {!word ? null : definition === undefined ? (
          <Loading />
        ) : definition ? (
          <div className={styles.exampleContainer}>
            <h2 className={styles.title}>Examples</h2>
            <div className={styles.content}>
              <ExampleList
                description={parameters.get("description") ?? undefined}
                partOfSpeech={parameters.get("partOfSpeech") ?? undefined}
                word={word}
              />
            </div>
          </div>
        ) : (
          <WordNotFoundMessage word={word} />
        )}
      </div>
      <GoogleAd className={styles.ad} />
    </main>
  );
};
