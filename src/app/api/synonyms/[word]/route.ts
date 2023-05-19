import { basename } from "node:path";
import { defaultRouteHeaders } from "@/app/utilities";
import { normalizeText, serializeSynonyms } from "@/domain";

export const GET = async ({ url }: Request): Promise<Response> => {
  // TODO Make this a static import.
  const { synonymLister } = await import("@/main/server");

  const word = normalizeText(
    decodeURIComponent(basename(new URL(url).pathname))
  );

  if (!word) {
    throw new Error("Word not defined");
  }

  return new Response(serializeSynonyms(synonymLister.list(word)), {
    headers: defaultRouteHeaders,
  });
};
