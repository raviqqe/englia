import configuration from "../../src/configuration.json";

it("successfully loads", () => {
  cy.visit(`https://${configuration.domain}/about`);
});
