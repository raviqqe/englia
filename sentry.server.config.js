import * as Sentry from "@sentry/nextjs";
import configuration from "./src/configuration.json";

Sentry.init(configuration.sentry);
