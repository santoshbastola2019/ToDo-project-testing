describe("Login Tests", () => {
  let loginData;

  before(() => {
    cy.fixture("loginData").then((data) => {
      loginData = data;
    });
  });

  beforeEach(() => {
    cy.visit("/");
  });

  it("[TC-UA-01] Login with valid user", () => {
    cy.Login(loginData.validUser.email, loginData.validUser.password);
    cy.get("#toast-container").should("contain", "Welcome");
  });

  it("[TC-UA-02] Login with empty Email field", () => {
    cy.get('input[type="email"]').clear().type(loginData.emptyUser.email);
    cy.get("#password").click();
    cy.get(".error-message").should("contain", "Email is required");
  });

  it("[TC-UA-03] Login with empty Password field", () => {
    cy.get('input[type="email"]').clear().type(loginData.validUser.email);
    cy.get("#password").clear().type(loginData.emptyUser.password);
    cy.get('app-button[text="Login"]').click();
    cy.get("#toast-container").should("contain", "User not found");
  });

  it("[TC-UA-04] Login with both empty Email and Password fields", () => {
    cy.get('input[type="email"]').clear().type(loginData.emptyUser.email);
    cy.get("#password").click();
    cy.get(".error-message").should("contain", "Email is required");
  });

  it("[TC-UA-05] Login with invalid user", () => {
    cy.get('input[type="email"]').clear().type(loginData.invalidUser.email);
    cy.get("#password").clear().type(loginData.invalidUser.password);
    cy.get('app-button[text="Login"]').click();
    cy.get(".error-message").should("contain", "Invalid Pattern");
  });

  it("[TC-UA-06] Login with invalid email format", () => {
    cy.get('input[type="email"]').clear().type(loginData.invalidUser.email);
    cy.get("#password").click();
    cy.get(".error-message").should("contain", "Invalid Pattern");
  });

  it("[TC-UA-07] Login with invalid password", () => {
    cy.get('input[type="email"]').clear().type(loginData.validUser.email);
    cy.get("#password").clear().type(loginData.invalidUser.password);
    cy.get('app-button[text="Login"]').click();
    cy.get("#toast-container").should("contain", "User not found");
  });

  it("[TC-UA-08] Redirect to Create new account page", () => {
    cy.get(".create-account").click();
    cy.get(".container-signup-text").should(
      "contain",
      "Create an account to get started with TODO APP"
    );
  });

  it("[TC-UA-09] Redirect to Forgot Password page", () => {
    cy.get('span[routerlink="/forgot-password"]').click();
    cy.get(".container-forgotpassword-info").should(
      "contain",
      "Forgot your password?"
    );
  });
});
