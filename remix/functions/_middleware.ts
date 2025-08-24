import configuration from "@dictionary/application/configuration";
import * as sentry from "@sentry/cloudflare";

export const onRequest = [
  sentry.sentryPagesPlugin(() => configuration.sentry.sdk),
];
