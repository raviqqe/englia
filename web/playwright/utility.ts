import { env } from "node:process";
import configuration from "@dictionary/application/configuration";
import { test as baseTest } from "@playwright/test";
import { sleep } from "@raviqqe/loscore/async";

const interactionDelay = 2000;

export const test = baseTest.extend({
  context: async ({ context }, use) => {
    const token = env.INTEGRATION_TEST_TOKEN;

    if (!token) {
      throw new Error("Integration test token not defined");
    }

    await context.route(
      ({ host }) => host === configuration.domain.main,
      (route) =>
        route.continue({
          headers: {
            ...route.request().headers(),
            "x-integration-test-token": token,
          },
        }),
    );

    await use(context);
  },
});

export const waitForInteraction = (): Promise<void> => sleep(interactionDelay);
