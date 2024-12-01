import configuration from "@dictionary/application/configuration";
import * as sentry from "@sentry/remix";
import { renderToReadableStream } from "react-dom/server";
import { type EntryContext, ServerRouter } from "react-router";

sentry.init(configuration.sentry.sdk);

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
