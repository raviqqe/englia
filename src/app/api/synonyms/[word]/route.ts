import { basename } from "node:path";
import { defaultRouteHeaders } from "@/app/utilities";
import { normalizeText, serializeSynonyms } from "@/domain";

export const GET = async ({ headers, url }: Request): Promise<Response> => {
  // TODO Make this a static import.
  const { synonymLister, httpRequestAuthorizer } = await import(
    "@/main/server"
  );

  await httpRequestAuthorizer.authorize(headers.get("authorization"));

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
