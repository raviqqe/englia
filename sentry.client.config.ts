import {
  browserProfilingIntegration,
  browserTracingIntegration,
  init,
} from "@sentry/nextjs";
import configuration from "./src/configuration.json";

init({
  ...configuration.sentry.sdk,
  integrations: [
    browserProfilingIntegration(),
    browserTracingIntegration({
      tracePropagationTargets: ["localhost", /^https:\/\/englia\.app\/api/],
    }),
  ],
});
