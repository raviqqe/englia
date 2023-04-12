import { stream, stringsToBytes } from "@raviqqe/hidash";
import { exampleGenerationService, httpRequestAuthorizer } from "@/main/server";

export const GET = async (request: Request): Promise<Response> => {
  await httpRequestAuthorizer.authorize(request.headers.get("authorization"));

  const { searchParams } = new URL(request.url);
  const word = searchParams.get("word");
  const context = searchParams.get("context");

  if (!word) {
    throw new Error("Word not defined");
  }

  return new Response(
    stringsToBytes(stream(exampleGenerationService.generate(word, context)))
  );
};
