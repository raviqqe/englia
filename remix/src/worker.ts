import configuration from "@dictionary/application/configuration";
import { withSentry } from "@sentry/cloudflare";
import { omit } from "es-toolkit";
import { createRequestHandler, RouterContextProvider } from "react-router";
import { cloudflareContext } from "./context.js";

const handle = createRequestHandler(
  () => import("virtual:react-router/server-build"),
  import.meta.env.MODE,
);

export default withSentry(
  () =>
    omit(configuration.sentry.sdk, [
      "profilesSampleRate",
      "replaysOnErrorSampleRate",
      "replaysSessionSampleRate",
    ]),
  {
    fetch: (request, env, ctx) =>
      handle(
        request,
        new RouterContextProvider(new Map([[cloudflareContext, { ctx, env }]])),
      ),
  } satisfies ExportedHandler<Env>,
);
