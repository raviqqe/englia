import configuration from "@dictionary/application/configuration";
import { CloudflareBinder } from "@dictionary/application/infrastructure/edge";
import { withSentry } from "@sentry/cloudflare";
import { omit } from "es-toolkit";
import { createRequestHandler } from "react-router";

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
    fetch: (request, env) =>
      new CloudflareBinder(env).run(() => handle(request)),
  } satisfies ExportedHandler<Env>,
);
