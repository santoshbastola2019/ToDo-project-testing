Cypress.Commands.add("login", (email, password) => {
  cy.get("#email").clear().type(email);
  cy.get("#password").clear().type(password);
  cy.get('app-button[text="Login"]').click();
});

Cypress.Commands.add("signUp", (user) => {
  cy.get("#username").clear().type(user.name);
  cy.get("#gender1").check();
  cy.get("#dob").clear().type(user.dob);
  cy.get("#phone").clear().type(user.phone);
  cy.get("#email").clear().type(user.email);
});

Cypress.Commands.add("setPassword", (password, confirmPassword) => {
  cy.get("#password").clear().type(password);
  cy.get("#confirmpassword").clear().type(confirmPassword);
});
