import { type LoaderFunctionArgs } from "@remix-run/server-runtime";
import satori from "satori";
import { OpenGraphWordDefinition } from "~/app/components/OpenGraphWordDefinition.jsx";
import { queryRouteHeaders } from "~/app/utility.js";
import { partOfSpeechLister } from "~/main/edge/part-of-speech-lister.js";
import { wordDescriptionLister } from "~/main/edge/word-description-lister.js";

export const loader = async ({
  params: { word = "" },
}: LoaderFunctionArgs): Promise<Response> => {
  const [description] = await wordDescriptionLister.list(word);
  const partsOfSpeech = await partOfSpeechLister.list(word);

  if (!description || !partsOfSpeech?.length) {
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
    { headers: queryRouteHeaders },
  );
};
