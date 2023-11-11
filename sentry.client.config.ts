import {
  BrowserProfilingIntegration,
  BrowserTracing,
  addTracingExtensions,
  init,
} from "@sentry/nextjs";
import configuration from "./src/configuration.json";

addTracingExtensions();

init({
  ...configuration.sentry.sdk,
  integrations: [
    new BrowserProfilingIntegration(),
    new BrowserTracing({
      tracePropagationTargets: ["localhost", /^https:\/\/englia\.app\/api/],
    }),
  ],
});
