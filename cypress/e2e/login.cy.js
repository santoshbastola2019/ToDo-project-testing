describe("Login Tests", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("[TC-UA-01]Login with valid user", () => {
    cy.fixture("loginData").then(({ validUser }) => {
      cy.Login(validUser.email, validUser.password);

      // Assertion for successful login
      cy.get("#toast-container").should("contain", "Welcome");
    });
  });

  it("[TC-UA-02]Login with empty Email field", () => {
    cy.fixture("loginData").then(({ emptyUser }) => {
      cy.get('input[type="email"]').clear().type(emptyUser.email);
      cy.get("#password").click();
      cy.get(".error-message").should("contain", "Email is required");
    });
  });

  it("[TC-UA-03]Login with empty Password field", () => {
    cy.fixture("loginData").then(({ emptyUser }) => {
      cy.get('input[type="email"]').clear().type("admin@admin.com");
      cy.get("#password").clear().type(emptyUser.password);
      cy.get('app-button[text="Login"]').click();
      cy.get("#toast-container").should("contain", "User not found");
    });
  });

  it("[TC-UA-04]Login with both empty Password and empty Email fields", () => {
    cy.fixture("loginData").then(({ emptyUser }) => {
      cy.get('input[type="email"]').clear().type(emptyUser.email);
      cy.get("#password").click();
      cy.get(".error-message").should("contain", "Email is required");
    });
  });

  it("[TC-UA-05]Login with invalid user", () => {
    cy.fixture("loginData").then(({ invalidUser }) => {
      cy.get('input[type="email"]').clear().type(invalidUser.email);
      cy.get("#password").clear().type(invalidUser.password);
      cy.get('app-button[text="Login"]').click();
      cy.get(".error-message").should("contain", "Invalid Pattern");
    });
  });

  it("[TC-UA-06]Login with invalid email", () => {
    cy.get('input[type="email"]').clear().type("invalidemail");
    cy.get("#password").click();
    cy.get(".error-message").should("contain", "Invalid Pattern");
  });

  it("[TC-UA-07]Login with invalid password", () => {
    cy.fixture("loginData").then(({ invalidUser }) => {
      cy.get('input[type="email"]').clear().type("admin@admin.com");
      cy.get("#password").clear().type(invalidUser.password);
      cy.get('app-button[text="Login"]').click();
      cy.get("#toast-container").should("contain", "User not found");
    });
  });

  it("[TC-UA-08]Redirect to Create new account page", () => {
    cy.get('span[class="create-account"]').click();
    cy.get(".container-signup-text").should(
      "contain",
      "Create an account to get started with TODO APP"
    );
  });

  it("[TC-UA-09]Redirect to Forgot Password page", () => {
    cy.get('span[class="forgot-password"]').click();
    cy.get(".container-forgotpassword-info").should(
      "contain",
      "Forgot your password?"
    );
  });
});
