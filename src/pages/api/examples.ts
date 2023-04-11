import { exampleGenerationService, httpRequestAuthorizer } from "@/main/server";

export default async (request: Request): Promise<Response> => {
  await httpRequestAuthorizer.authorize(request.headers.get("authorization"));

  const { searchParams } = new URL(request.url);
  const word = searchParams.get("word");
  const context = searchParams.get("context");

  if (!word) {
    throw new Error("Word not defined");
  }

  return new Response(await exampleGenerationService.generate(word, context));
};
