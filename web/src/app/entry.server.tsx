import { renderToReadableStream } from "react-dom/server";
import { type EntryContext, ServerRouter } from "react-router";

export default async (
  request: Request,
  status: number,
  headers: Headers,
  context: EntryContext,
): Promise<Response> => {
  const body = await renderToReadableStream(
    <ServerRouter context={context} url={request.url} />,
    {
      onError: () => {
        status = 500;
      },
      signal: request.signal,
    },
  );

  headers.set("content-type", "text/html");

  return new Response(body, { headers, status });
};
