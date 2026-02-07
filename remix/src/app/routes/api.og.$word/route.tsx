import type { LoaderFunctionArgs } from "react-router";
import satori from "satori";
import { OpenGraphWordDefinition } from "~/app/components/OpenGraphWordDefinition.js";
import { partOfSpeechLister } from "~/main/edge/part-of-speech-lister.js";
import { wordDescriptionLister } from "~/main/edge/word-description-lister.js";

export const loader = async ({ params: { word } }: LoaderFunctionArgs): Promise<Response> => {
  if (!word) {
    return new Response(null, { status: 404 });
  }

  const [descriptions, partsOfSpeech] = await Promise.all([
    wordDescriptionLister.list(word),
    partOfSpeechLister.list(word),
  ]);
  const [description] = descriptions;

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
        fonts: [],
        height: 630,
        width: 1200,
      },
    ),
  );
};
