import configuration from "@dictionary/application/configuration";
import { HydratedRouter } from "react-router/dom";
import { useLocation, useMatches } from "react-router";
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
      <HydratedRouter />
    </StrictMode>,
  );
});
