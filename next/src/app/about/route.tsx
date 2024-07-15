import styles from "./page.module.css";
import { Link } from "@/app/components/Link.jsx";
import { WordNotFoundMessage } from "@/app/components/WordNotFoundMessage.jsx";
import { WordDefinition } from "@/app/components/server/WordDefinition.jsx";
import { buildDefinitionUrl, queryRouteHeaders } from "@/app/utility.js";
import { wordDefinitionFinder } from "@/main/edge/word-definition-finder.js";
import { LoaderFunctionArgs } from "@remix-run/node";
import { json, useLoaderData } from "@remix-run/react";

export const loader = async ({
  request,
}: LoaderFunctionArgs): Promise<Response> => {
  return json(
    await wordDefinitionFinder.find(
      new URL(request.url).searchParams.get("word") || "infinity",
    ),
    queryRouteHeaders,
  );
};

interface Props {
  searchParams?: { word?: string };
}

export default async ({
  searchParams: { word = "infinity" } = {},
}: Props): Promise<JSX.Element> => {
  const definition = useLoaderData<typeof loader>();

  return (
    <div className={styles.container}>
      <div className={styles.definition}>
        {definition ? (
          <WordDefinition definition={definition} />
        ) : (
          <WordNotFoundMessage word={word} />
        )}
      </div>
      <div className={styles.linkContainer}>
        <Link href={buildDefinitionUrl(word)}>View in Web App</Link>
      </div>
    </div>
  );
};
