import configuration from "@dictionary/application/configuration";
import { withSentry } from "@sentry/cloudflare";
import { createRequestHandler } from "react-router";

const requestHandler = createRequestHandler(
  () => import("virtual:react-router/server-build"),
  import.meta.env.MODE,
);

export default withSentry(() => configuration.sentry.sdk, {
  fetch: (request, env, ctx) =>
    requestHandler(request, { cloudflare: { ctx, env } }),
} satisfies ExportedHandler<Env>);
