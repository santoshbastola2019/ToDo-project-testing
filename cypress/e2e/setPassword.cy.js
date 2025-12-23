describe("Set Password Page", () => {
  let signUpData;
  let passwordData;

  // Load fixtures ONCE
  before(() => {
    cy.fixture("signUp").then((data) => {
      signUpData = data;
    });

    cy.fixture("setPassword").then((data) => {
      passwordData = data;
    });
  });

  // Common setup before each test
  beforeEach(() => {
    cy.visit("/");
    cy.get(".create-account").click();

    const { validUser } = signUpData;

    cy.get("#username").clear().type(validUser.name);
    cy.get("#gender1").check({ force: true });
    cy.get("#dob").clear().type(validUser.dob);
    cy.get("#phone").clear().type(validUser.phone);
    cy.get("#email").clear().type(validUser.email);

    cy.get('app-button[text="Next"]').click();
  });

  it("[TC-UA-19] should allow user to set new password with valid and matching values", () => {
    cy.get("#password").should("be.visible").type(passwordData.validPassword);
    cy.get("#confirmpassword")
      .should("be.visible")
      .type(passwordData.confirmPassword);

    cy.get('app-button[text="Set Password"]').click();

    cy.get(".container-login-text").should(
      "contain",
      "Welcome back !Please login to your account"
    );
  });

  it("[TC-UA-20] should discard user with different password and confirm password", () => {
    cy.get("#password").type(passwordData.validPassword);
    cy.get("#confirmpassword").type(passwordData.mismatchPassword);

    cy.get('app-button[text="Set Password"]').click();

    cy.get("p.error-message")
      .should("be.visible")
      .and("contain.text", "Passwords do not match");
  });

  it("[TC-UA-21] should discard user with password less than 8 characters", () => {
    cy.get("#password").type(passwordData.invalidPassword);
    cy.get("#confirmpassword").click();

    cy.get("p.error-message")
      .should("be.visible")
      .and("contain.text", "Password must be at least 8 characters");
  });

  it("[TC-UA-22] should discard user with password not having special character", () => {
    cy.get("#password").type(passwordData.noCharacterPassword);
    cy.get("#confirmpassword").click();

    cy.get("p.error-message")
      .should("be.visible")
      .and("contain.text", "Password must contain a special character.");
  });

  it("[TC-UA-23] should discard user with password not having at least one number", () => {
    cy.get("#password").type(passwordData.noNumberPassword);
    cy.get("#confirmpassword").click();

    cy.get("p.error-message")
      .should("be.visible")
      .and("contain.text", "Password must contain at least one number.");
  });

  it("[TC-UA-24] should discard user with password not having at least one capital letter", () => {
    cy.get("#password").type(passwordData.noCapitalPassword);
    cy.get("#confirmpassword").click();

    cy.get("p.error-message")
      .should("be.visible")
      .and("contain.text", "Password must contain an Uppercase letter.");
  });

  it("[TC-UA-25] should mask password by default", () => {
    cy.get("#password").should("have.attr", "type", "password");
    cy.get("#confirmpassword").should("have.attr", "type", "password");
  });

  it("[TC-UA-26] should unmask password when clicking toggle", () => {
    cy.get("#password").type(passwordData.validPassword);
    cy.get("#confirmpassword").type(passwordData.confirmPassword);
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
