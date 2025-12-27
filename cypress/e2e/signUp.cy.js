describe("Sign Up Page Tests", () => {
  let signUpData;

  before(() => {
    cy.fixture("signUp").then((data) => {
      signUpData = data;
    });
  });

  beforeEach(() => {
    cy.visit("/");
    cy.get(".create-account").click();
  });

  it("[TC-UA-10] SignUp with valid user", () => {
    cy.signUp(signUpData.validUser);

    cy.get('app-button[text="Next"]').click();
    cy.get(".container-password-text").should("contain", "Set your password");
  });

  it("[TC-UA-11] should display all labels, input fields and buttons", () => {
    cy.contains("Name").should("be.visible");
    cy.contains("Gender").should("be.visible");
    cy.contains("DOB").should("be.visible");
    cy.contains("Phone").should("be.visible");
    cy.contains("Email address").should("be.visible");

    cy.get("#username").should("be.visible");
    cy.get("#dob").should("be.visible");
    cy.get("#phone").should("be.visible");
    cy.get("#email").should("be.visible");

    cy.get("#gender1").should("be.visible");
    cy.get("#gender2").should("be.visible");
    cy.get("#gender3").should("be.visible");

    cy.get('app-button[text="Next"]').should("be.visible");
    cy.contains("Already have an account").should("be.visible");
    cy.get('a[routerlink="/login"]').should("contain", "Login");
  });

  it("[TC-UA-12] SignUp with empty email", () => {
    cy.signUp(signUpData.validUser);
    cy.get("#email").clear();

    cy.get('app-button[text="Next"]').click();
    cy.get("div.error-message").should("contain", "Email is required");
  });

  it("[TC-UA-13] should allow switching gender radio buttons", () => {
    cy.get("#gender1").check().should("be.checked");
    cy.get("#gender2").check().should("be.checked");
    cy.get("#gender3").check().should("be.checked");
  });

  it("[TC-UA-15] should allow selecting country code and phone number", () => {
    cy.get(".form-select").select("+966").should("contain", "+966");

    cy.get("#phone").type("1234567890").should("have.value", "1234567890");
  });

  it("[TC-UA-16] should show country codes list", () => {
    cy.get(".form-select")
      .should("contain", "Nep +977")
      .and("contain", "+966")
      .and("contain", "+555")
      .and("contain", "+444");
  });

  it("[TC-UA-17] SignUp with invalid email", () => {
    cy.signUp(signUpData.invalidUser);

    cy.get('app-button[text="Next"]').click();
    cy.get("div.error-message").should("contain", "Invalid Pattern");
  });

  it("[TC-UA-18] Redirect to Login page", () => {
    cy.get(".-login").click();
    cy.get(".container-login-text").should("contain", "Welcome back");
  });
});
