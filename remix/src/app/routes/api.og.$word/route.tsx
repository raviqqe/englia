import configuration from "@dictionary/application/configuration";
import { ImageResponse } from "@vercel/og";
import type { LoaderFunctionArgs } from "react-router";
import { array, parse, string } from "valibot";
import { OpenGraphWordDefinition } from "~/app/components/OpenGraphWordDefinition.js";

const baseUrl = `https://${configuration.domain.main}`;

export const loader = async ({ params: { word } }: LoaderFunctionArgs): Promise<Response> => {
  if (!word) {
    return new Response(null, { status: 404 });
  }

  const url = new URL("/api/descriptions", baseUrl);
  url.searchParams.set("input", JSON.stringify({ word }));
  const [description] = parse(array(string()), await (await fetch(url)).json());

  url.pathname = "/api/parts-of-speech/v2";
  url.searchParams.set("input", JSON.stringify(word));
  const partsOfSpeech = parse(array(string()), await (await fetch(url)).json());

  if (!description || !partsOfSpeech.length) {
    return new Response(null, { status: 404 });
  }

  return new ImageResponse(
    <OpenGraphWordDefinition description={description} partsOfSpeech={partsOfSpeech} word={word} />,
    {
      height: 630,
      width: 1200,
    },
  );
};
