import configuration from "@dictionary/application/configuration";
import { withSentry } from "@sentry/cloudflare";
import { createRequestHandler } from "react-router";

const handle = createRequestHandler(
  () => import("virtual:react-router/server-build"),
  import.meta.env.MODE,
);

export default withSentry(() => configuration.sentry.sdk, {
  fetch: (request, env, ctx) => handle(request, { cloudflare: { ctx, env } }),
} satisfies ExportedHandler<Env>);
