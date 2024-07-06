import { OpenGraphWordDefinition } from "@/app/components/OpenGraphWordDefinition.jsx";
import { ImageResponse } from "@vercel/og";
import { wordDescriptionLister } from "@/main/edge/word-description-lister.js";
import { notFound } from "next/navigation.js";
import { partOfSpeechLister } from "@/main/edge/part-of-speech-lister.js";

export const GET = async (
  _: Request,
  { params: { word } }: { params: { word: string } },
) => {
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
      width: 1200,
      height: 630,
    },
  );
};
