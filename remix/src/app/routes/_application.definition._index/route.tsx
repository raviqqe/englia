import configuration from "@dictionary/application/configuration";
import { Await, useLoaderData } from "@remix-run/react";
import { defer, type TypedDeferredData } from "@remix-run/server-runtime";
import { Suspense } from "react";
import styles from "./route.module.scss";
import { Loading } from "~/app/components/Loading.js";
import { Title } from "~/app/components/Title.js";
import { WelcomeMessage } from "~/app/components/WelcomeMessage.js";
import { WordsOfTheDay } from "~/app/components/WordsOfTheDay.js";
import { buildQueryRouteHeaders } from "~/app/utility.js";
import { wordsOfTheDayLister } from "~/main/edge/words-of-the-day-lister.js";

export { headers } from "~/app/root.js";

export const loader = (): TypedDeferredData<{ words: Promise<string[]> }> =>
  defer(
    { words: wordsOfTheDayLister.list() },
    {
      headers: buildQueryRouteHeaders(
        configuration.wordsOfTheDay.age,
        configuration.wordsOfTheDay.age,
        configuration.wordsOfTheDay.age,
      ),
    },
  );

export default (): JSX.Element => {
  const { words } = useLoaderData<typeof loader>();

  return (
    <div className={styles.content}>
      <Title>Word Definitions</Title>
      <div className={styles.wordsOfTheDay}>
        <WelcomeMessage emoji="📚" title="Definitions">
          Uncover word meanings instantly with Englia Definitions. Explore the
          power of our AI-driven English dictionary. Start now!
        </WelcomeMessage>
        <Suspense fallback={<Loading />}>
          <Await resolve={words}>
            {(words) => <WordsOfTheDay words={words} />}
          </Await>
        </Suspense>
      </div>
    </div>
  );
};
