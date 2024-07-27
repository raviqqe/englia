import { json, useLoaderData } from "@remix-run/react";
import { type TypedResponse } from "@remix-run/server-runtime";
import styles from "./route.module.scss";
import { Title } from "~/app/components/Title.js";
import { WelcomeMessage } from "~/app/components/WelcomeMessage.js";
import { WordsOfTheDay } from "~/app/components/WordsOfTheDay.js";
import { buildQueryRouteHeaders } from "~/app/utility.js";
import { wordsOfTheDayLister } from "~/main/edge/words-of-the-day-lister.js";

const day = 60 * 60 * 24;

export const loader = async (): Promise<TypedResponse<string[]>> =>
  json(await wordsOfTheDayLister.list(), {
    headers: buildQueryRouteHeaders(day, day),
  });

export default (): JSX.Element => {
  const words = useLoaderData<typeof loader>();

  return (
    <div className={styles.content}>
      <Title>Word Definitions</Title>
      <div className={styles.wordsOfTheDay}>
        <WelcomeMessage emoji="📚" title="Definitions">
          Uncover word meanings instantly with Englia Definitions. Explore the
          power of our AI-driven English dictionary. Start now!
        </WelcomeMessage>
        <WordsOfTheDay words={words} />
      </div>
    </div>
  );
};
