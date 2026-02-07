import { ImageResponse } from "@vercel/og";
import type { LoaderFunctionArgs } from "react-router";
import { OpenGraphWordDefinition } from "~/app/components/OpenGraphWordDefinition.js";
import { partOfSpeechLister } from "~/main/edge/part-of-speech-lister.js";
import { wordDescriptionLister } from "~/main/edge/word-description-lister.js";

export const loader = async ({
  params: { word },
}: LoaderFunctionArgs): Promise<Response> => {
  if (!word) {
    return new Response(null, { status: 404 });
  }

  const [description] = await wordDescriptionLister.list(word);
  const partsOfSpeech = await partOfSpeechLister.list(word);

  if (!description || !partsOfSpeech.length) {
    return new Response(null, { status: 404 });
  }

  return new ImageResponse(
    <OpenGraphWordDefinition
      description={description}
      partsOfSpeech={partsOfSpeech}
      word={word}
    />,
    {
      height: 630,
      width: 1200,
    },
  );
};
