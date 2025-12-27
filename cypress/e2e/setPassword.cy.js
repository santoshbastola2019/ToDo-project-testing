describe("Set Password Page", () => {
  let signUpData;
  let passwordData;

  // Load fixtures once
  before(() => {
    cy.fixture("signUp").then((data) => {
      signUpData = data;
    });
    cy.fixture("setPassword").then((data) => {
      passwordData = data;
    });
  });

  beforeEach(() => {
    cy.visit("/");
    cy.get(".create-account").click();
    cy.signUp(signUpData.validUser); // fill form
    cy.get('app-button[text="Next"]').click(); // go to Set Password page
  });

  it("[TC-UA-19] valid and matching passwords", () => {
    cy.setPassword(passwordData.validPassword, passwordData.confirmPassword);
    cy.get('app-button[text="Set Password"]').click();
    cy.get("#toast-container").should("contain", "password set");
  });

  it("[TC-UA-20] mismatched passwords", () => {
    cy.setPassword(passwordData.validPassword, passwordData.mismatchPassword);
    cy.get('app-button[text="Set Password"]').click();
    cy.get("p.error-message").should("contain.text", "Passwords do not match");
  });

  it("[TC-UA-21] password less than 8 characters", () => {
    cy.setPassword(passwordData.invalidPassword, passwordData.invalidPassword);
    cy.get('app-button[text="Set Password"]').click();
    cy.get("p.error-message").should(
      "contain.text",
      "Password must be at least 8 characters"
    );
  });

  it("[TC-UA-22] password without special character", () => {
    cy.setPassword(
      passwordData.noCharacterPassword,
      passwordData.noCharacterPassword
    );
    cy.get('app-button[text="Set Password"]').click();
    cy.get("p.error-message").should("contain.text", "special character");
  });

  it("[TC-UA-23] password without number", () => {
    cy.setPassword(
      passwordData.noNumberPassword,
      passwordData.noNumberPassword
    );
    cy.get('app-button[text="Set Password"]').click();
    cy.get("p.error-message").should("contain.text", "one number");
  });

  it("[TC-UA-24] password without capital letter", () => {
    cy.setPassword(
      passwordData.noCapitalPassword,
      passwordData.noCapitalPassword
    );
    cy.get('app-button[text="Set Password"]').click();
    cy.get("p.error-message").should("contain.text", "Uppercase");
  });

  it("[TC-UA-25] mask password by default", () => {
    cy.get("#password").should("have.attr", "type", "password");
    cy.get("#confirmpassword").should("have.attr", "type", "password");
  });

  it("[TC-UA-26] unmask password when clicking toggle", () => {
    cy.setPassword(passwordData.validPassword, passwordData.confirmPassword);
    cy.get("fa-icon.ng-fa-icon.right-icon").first().click();
    cy.get("fa-icon.ng-fa-icon.right-icon").last().click();
    cy.get("#password").should("have.attr", "type", "text");
    cy.get("#confirmpassword").should("have.attr", "type", "text");
  });

  it("[TC-UA-27] redirect to Create new account page", () => {
    cy.get(".create-account").click();
    cy.get(".container-signup-text").should(
      "contain",
      "Create an account to get started with TODO APP"
    );
  });
});
