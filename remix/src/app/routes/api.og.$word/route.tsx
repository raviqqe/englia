import type { LoaderFunctionArgs } from "react-router";
import satori from "satori";
import { OpenGraphWordDefinition } from "~/app/components/OpenGraphWordDefinition.js";
import { queryRouteHeaders } from "~/app/utility.js";
import { partOfSpeechLister } from "~/main/edge/part-of-speech-lister.js";
import { wordDescriptionLister } from "~/main/edge/word-description-lister.js";

const fontUrl =
  "https://cdn.jsdelivr.net/fontsource/fonts/inter@latest/latin-400-normal.woff";

export const loader = async ({
  params: { word = "" },
}: LoaderFunctionArgs): Promise<Response> => {
  const [[description], partsOfSpeech] = await Promise.all([
    wordDescriptionLister.list(word),
    partOfSpeechLister.list(word),
  ]);

  if (!description || !partsOfSpeech.length) {
    return new Response(null, { status: 404 });
  }

  const headers = queryRouteHeaders;
  headers.set("content-type", "image/svg+xml");

  return new Response(
    await satori(
      <OpenGraphWordDefinition
        description={description}
        partsOfSpeech={partsOfSpeech}
        word={word}
      />,
      {
        fonts: [
          {
            data: await (await fetch(fontUrl)).arrayBuffer(),
            name: "Inter Variable",
          },
        ],
        height: 630,
        width: 1200,
      },
    ),
    { headers },
  );
};
