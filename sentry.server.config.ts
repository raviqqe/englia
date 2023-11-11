import { addTracingExtensions, init } from "@sentry/nextjs";
import configuration from "./src/configuration.json";

addTracingExtensions();

init(configuration.sentry.sdk);
