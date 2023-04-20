import { toByteStream, toStream } from "@raviqqe/hidash/stream.js";
import { defaultRouteHeaders } from "@/app/utilities";
import { exampleGenerationService, httpRequestAuthorizer } from "@/main/server";

export const GET = async ({ headers, url }: Request): Promise<Response> => {
  await httpRequestAuthorizer.authorize(headers.get("authorization"));

  const { searchParams } = new URL(url);
  const word = searchParams.get("word");
  const definition = searchParams.get("definition");
  const context = searchParams.get("context");

  if (!word) {
    throw new Error("Word not defined");
  }

  return new Response(
    toByteStream(
      toStream(
        exampleGenerationService.generate(word, {
          context: context ?? "",
          definition: definition ?? "",
        })
      )
    ),
    { headers: defaultRouteHeaders }
  );
};
