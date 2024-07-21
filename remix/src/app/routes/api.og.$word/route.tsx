import { type LoaderFunctionArgs } from "@remix-run/cloudflare";
import { ImageResponse } from "@vercel/og";
import { notFound } from "next/navigation.js";
import { OpenGraphWordDefinition } from "~/app/components/OpenGraphWordDefinition.jsx";
import { partOfSpeechLister } from "~/main/edge/part-of-speech-lister.js";
import { wordDescriptionLister } from "~/main/edge/word-description-lister.js";

export const loader = async ({
  params: { word = "" },
}: LoaderFunctionArgs): Promise<Response> => {
  const [description] = await wordDescriptionLister.list(word);
  const partsOfSpeech = await partOfSpeechLister.list(word);

  if (!description || !partsOfSpeech?.length) {
    notFound();
  }

  return new ImageResponse(
    (
      <OpenGraphWordDefinition
        description={description}
        partsOfSpeech={partsOfSpeech}
        word={word}
      />
    ),
    {
      height: 630,
      width: 1200,
    },
  );
};
