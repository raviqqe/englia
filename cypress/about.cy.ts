import configuration from "../src/configuration.json";
import { it } from "vitest";
import {} from "cypress";

it("successfully loads", () => {
  cy.visit(`https://${configuration.domain}/about`);
});
