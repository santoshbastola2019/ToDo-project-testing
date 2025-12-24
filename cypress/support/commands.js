Cypress.Commands.add("Login", (email, password) => {
  cy.get('input[type="email"]').clear().type(email);
  cy.get("#password").clear().type(password);
  cy.get('app-button[text="Login"]').click();
});
