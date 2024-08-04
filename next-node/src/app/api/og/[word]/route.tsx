import configuration from "@dictionary/application/configuration";
import { ImageResponse } from "@vercel/og";
import { notFound } from "next/navigation.js";
import { OpenGraphWordDefinition } from "~/app/components/WordDefinition.jsx";

const baseUrl = `https://${configuration.domain}`;

export const GET = async (
  _: Request,
  { params: { word } }: { params: { word: string } },
): Promise<Response> => {
  const url = new URL("/api/descriptions", baseUrl);
  url.searchParams.set("input", JSON.stringify(word));
  const [description] = await (await fetch(url)).json();

  url.pathname = "/api/parts-of-speech";
  url.searchParams.set("input", JSON.stringify(word));
  const partsOfSpeech = await (await fetch(url)).json();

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
