import configuration from "../../src/configuration.json";

it("successfully loads", () => {
  cy.visit(`https://${configuration.domain}/about`);
});

it("reloads a example form", () => {
  cy.visit(`https://${configuration.domain}/example`);
  cy.visit(`https://${configuration.domain}/example`);
});
