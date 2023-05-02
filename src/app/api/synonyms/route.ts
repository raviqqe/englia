import { map } from "@raviqqe/hidash/promise.js";
import { toByteStream, toStream } from "@raviqqe/hidash/stream.js";
import { defaultRouteHeaders } from "@/app/utilities";
import { normalizeText } from "@/domain";

export const GET = async ({ headers, url }: Request): Promise<Response> => {
  // TODO Make this a static import.
  const { thesaurusService, httpRequestAuthorizer } = await import(
    "@/main/server"
  );

  await httpRequestAuthorizer.authorize(headers.get("authorization"));

  const { searchParams } = new URL(url);
  const word = normalizeText(searchParams.get("word") ?? "");

  if (!word) {
    throw new Error("Word not defined");
  }

  return new Response(
    toByteStream(toStream(map(thesaurusService.list(word), JSON.stringify))),
    { headers: defaultRouteHeaders }
  );
};
