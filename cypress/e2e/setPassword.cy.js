describe("Set Password Page", () => {
  let signUpData;

  // Load SignUp fixture ONCE
  before(() => {
    cy.fixture("signUp").then((data) => {
      signUpData = data;
    });
  });

  // Common setup before each test
  beforeEach(() => {
    cy.goToSetPasswordPage("validUser");
  });

  it.only("[TC-UA-19] should allow user to set new password with valid and matching values", () => {
    cy.setPassword("valid");
    cy.get('app-button[text="Set Password"]').click();
    cy.get("#toast-container").should("contain", "password set");
  });

  it("[TC-UA-20] should discard user with different password and confirm password", () => {
    cy.setPassword("mismatch");
    cy.get('app-button[text="Set Password"]').click();
    cy.get("p.error-message")
      .should("be.visible")
      .and("contain.text", "Passwords do not match");
  });

  it("[TC-UA-21] should discard user with password less than 8 characters", () => {
    cy.setPassword("short");
    cy.get('app-button[text="Set Password"]').click();
    cy.get("p.error-message")
      .should("be.visible")
      .and("contain.text", "Password must be at least 8 characters");
  });

  it("[TC-UA-22] should discard user with password not having special character", () => {
    cy.setPassword("noSpecialChar");
    cy.get('app-button[text="Set Password"]').click();
    cy.get("p.error-message")
      .should("be.visible")
      .and("contain.text", "Password must contain a special character.");
  });

  it("[TC-UA-23] should discard user with password not having at least one number", () => {
    cy.setPassword("noNumber");
    cy.get('app-button[text="Set Password"]').click();
    cy.get("p.error-message")
      .should("be.visible")
      .and("contain.text", "Password must contain at least one number.");
  });

  it("[TC-UA-24] should discard user with password not having at least one capital letter", () => {
    cy.setPassword("noCapital");
    cy.get('app-button[text="Set Password"]').click();
    cy.get("p.error-message")
      .should("be.visible")
      .and("contain.text", "Password must contain an Uppercase letter.");
  });

  it("[TC-UA-25] should mask password by default", () => {
    cy.get("#password").should("have.attr", "type", "password");
    cy.get("#confirmpassword").should("have.attr", "type", "password");
  });

  it("[TC-UA-26] should unmask password when clicking toggle", () => {
    cy.setPassword("valid");
    cy.get('fa-icon[class="ng-fa-icon right-icon ng-tns-c53-0"]')
      .first()
      .click();
    cy.get('fa-icon[class="ng-fa-icon right-icon ng-tns-c53-0"]')
      .last()
      .click();
    cy.get("#password").should("have.attr", "type", "text");
    cy.get("#confirmpassword").should("have.attr", "type", "text");
  });

  it("[TC-UA-27] Redirect to Create new account page", () => {
    cy.get(".create-account").click();
    cy.get(".container-signup-text").should(
      "contain",
      "Create an account to get started with TODO APP"
    );
  });
});
