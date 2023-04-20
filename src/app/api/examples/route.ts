import { stream, stringsToBytes } from "@raviqqe/hidash";
import { exampleGenerationService, httpRequestAuthorizer } from "@/main/server";
import { defaultRouteHeaders } from "@/app/utilities";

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
    stringsToBytes(
      stream(
        exampleGenerationService.generate(word, {
          context: context ?? "",
          definition: definition ?? "",
        })
      )
    ),
    { headers: defaultRouteHeaders }
  );
};
