import { OpenGraphWordDefinition } from "@/app/components/OpenGraphWordDefinition.jsx";
import { ImageResponse } from "@vercel/og";
import styles from "./route.module.scss";
import { wordDescriptionLister } from "@/main/edge/word-description-lister.js";
import { notFound } from "next/navigation.js";
import { partOfSpeechLister } from "@/main/edge/part-of-speech-lister.js";

export const GET = async (request: Request) => {
  const word = new URL(request.url).searchParams.get("word");

  if (!word) {
    notFound();
  }

  const [description] = await wordDescriptionLister.list(word);
  const partsOfSpeech = await partOfSpeechLister.list(word);

  if (!description || !partsOfSpeech?.length) {
    notFound();
  }

  return new ImageResponse(
    (
      <OpenGraphWordDefinition
        className={styles.container}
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
