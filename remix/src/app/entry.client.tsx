import configuration from "@dictionary/application/configuration";
import { RemixBrowser , useLocation, useMatches } from "@remix-run/react";
import * as sentry from "@sentry/remix";
import { startTransition, StrictMode, useEffect } from "react";
import { hydrateRoot } from "react-dom/client";

sentry.init({
  ...configuration.sentry.sdk,
  integrations: [
    sentry.browserTracingIntegration({
      useEffect,
      useLocation,
      useMatches,
    }),
    sentry.replayIntegration(),
  ],
});

startTransition(() => {
  hydrateRoot(
    document,
    <StrictMode>
      <RemixBrowser />
    </StrictMode>,
  );
});
