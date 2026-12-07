import configuration from "@dictionary/application/configuration";
import * as sentry from "@sentry/react";
import { StrictMode, startTransition } from "react";
import { hydrateRoot } from "react-dom/client";
import { HydratedRouter } from "react-router/dom";
import { reloadingFetch } from "./reloading-fetch.js";

sentry.init({
  ...configuration.sentry.sdk,
  integrations: [
    sentry.browserTracingIntegration(),
    sentry.replayIntegration(),
  ],
});

startTransition(() => {
  hydrateRoot(
    document,
    <StrictMode>
      <HydratedRouter unstable_fetch={reloadingFetch} />
    </StrictMode>,
  );
});
