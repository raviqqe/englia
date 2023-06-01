import configuration from "../../src/configuration.json";
import { it } from "vitest";

it("successfully loads", () => {
  cy.visit(`https://${configuration.domain}/about`);
});
