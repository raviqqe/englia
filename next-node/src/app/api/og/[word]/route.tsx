import configuration from "@dictionary/application/configuration";
import { ImageResponse } from "@vercel/og";
import { notFound } from "next/navigation.js";
import { array, nullable, parse, string } from "valibot";
import { OpenGraphWordDefinition } from "~/app/components/WordDefinition.js";

const baseUrl = `https://${configuration.domain.main}`;

export const GET = async (
  _: Request,
  { params }: { params: Promise<{ word: string }> },
): Promise<Response> => {
  const { word } = await params;
  const url = new URL("/api/descriptions", baseUrl);
  url.searchParams.set("input", JSON.stringify({ word }));
  const [description] = parse(array(string()), await (await fetch(url)).json());

  url.pathname = "/api/parts-of-speech/v2";
  url.searchParams.set("input", JSON.stringify(word));
  const partsOfSpeech = parse(
    nullable(array(string())),
    await (await fetch(url)).json(),
  );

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
