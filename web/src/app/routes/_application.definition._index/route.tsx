import configuration from "@dictionary/application/configuration";
import { type FC, type JSX, Suspense } from "react";
import { Await, data, useLoaderData } from "react-router";
import { ErrorMessage } from "~/app/components/ErrorMessage.js";
import { Loading } from "~/app/components/Loading.js";
import { Title } from "~/app/components/Title.js";
import { WelcomeMessage } from "~/app/components/WelcomeMessage.js";
import { WordsOfTheDay } from "~/app/components/WordsOfTheDay.js";
import { buildQueryRouteHeaders, type RouterData } from "~/app/utility.js";
import { wordsOfTheDayLister } from "~/main/edge/words-of-the-day-lister.js";
import type { Route } from "./+types/route.js";
import styles from "./route.module.scss";

export { headers } from "~/app/root.js";

export const loader = (): RouterData<{ words: Promise<string[]> }> =>
  data(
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

export const ErrorBoundary: FC<Route.ErrorBoundaryProps> = ({
  error,
}: Route.ErrorBoundaryProps) => <ErrorMessage error={error} />;
