import configuration from "@dictionary/application/configuration";
import * as sentry from "@sentry/cloudflare";
import { createRequestHandler } from "react-router";

const handleRequest = createRequestHandler(
  () => import("virtual:react-router/server-build"),
  import.meta.env.MODE,
);

export default sentry.withSentry(() => configuration.sentry.sdk, {
  fetch: (request, env, ctx) =>
    handleRequest(request, { cloudflare: { ctx, env } }),
} satisfies ExportedHandler<Env>);
