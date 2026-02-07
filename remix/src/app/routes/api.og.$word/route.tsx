import openSans from "@fontsource-variable/open-sans/files/open-sans-latin-wght-normal.woff2?url";
import type { LoaderFunctionArgs } from "react-router";
import satori from "satori";
import { OpenGraphWordDefinition } from "~/app/components/OpenGraphWordDefinition.js";
import { baseUrl } from "~/environment.js";
import { partOfSpeechLister } from "~/main/edge/part-of-speech-lister.js";
import { wordDescriptionLister } from "~/main/edge/word-description-lister.js";

export const loader = async ({
  params: { word },
}: LoaderFunctionArgs): Promise<Response> => {
  if (!word) {
    return new Response(null, { status: 404 });
  }

  const [[description], partsOfSpeech] = await Promise.all([
    wordDescriptionLister.list(word),
    partOfSpeechLister.list(word),
  ]);

  if (!description || !partsOfSpeech.length) {
    return new Response(null, { status: 404 });
  }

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
            data: await (await fetch(new URL(openSans, baseUrl))).arrayBuffer(),
            name: "Open Sans",
            style: "normal",
            weight: 400,
          },
        ],
        height: 630,
        width: 1200,
      },
    ),
  );
};
