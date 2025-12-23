describe("Sign Up Page Tests", () => {
  beforeEach(() => {
    cy.visit("/");
    cy.get(".create-account").click();
  });

  it("[TC-UA-10]SignUp with valid user", () => {
    cy.fixture("signUp").then(({ validUser }) => {
      cy.get("#username").clear().type(validUser.name);
      cy.get("#gender1").check({ force: true });
      cy.get("#dob").clear().type(validUser.dob);
      cy.get("#phone").clear().type(validUser.phone);
      cy.get("#email").clear().type(validUser.email);
      cy.get('app-button[text="Next"]').click();
      cy.get(".container-password-text.ng-tns-c53-0").should(
        "contain",
        "Set your password"
      );
    });
  });

  it("[TC-UA-11]should display all labels, input fields and buttons", () => {
    // Labels
    cy.contains("Name").should("be.visible");
    cy.contains("Gender").should("be.visible");
    cy.contains("DOB").should("be.visible");
    cy.contains("Phone").should("be.visible");
    cy.contains("Email address").should("be.visible");

    //Input Fields
    cy.get("#username").should("be.visible");
    cy.get("#dob").should("be.visible");
    cy.get("#phone").should("be.visible");
    cy.get("#email").should("be.visible");

    //Gender Radio Buttons
    cy.get("#gender1").should("be.visible");
    cy.get("#gender2").should("be.visible");
    cy.get("#gender3").should("be.visible");

    //Buttons & Links
    cy.get('app-button[text="Next"]').should("be.visible");
    cy.contains("Already have an account").should("be.visible");
    cy.get('a[routerlink="/login"]').should("contain", "Login");
  });

  it.only("[TC-UA-12]SignUp with empty email", () => {
    cy.get("#email").clear().type(" ");
    cy.get('app-button[text="Next"]').click();
    cy.get('div[class="error-message"]').should("contain", "Email is required");
  });

  it("[TC-UA-13]should allow user to switch between Male, Female and Others radio buttons", () => {
    // ---- Select Male ----
    cy.get("#gender1").check({ force: true });
    cy.get("#gender1").should("be.checked");
    cy.get("#gender2").should("not.be.checked");
    cy.get("#gender3").should("not.be.checked");

    // ---- Switch to Female ----
    cy.get("#gender2").check({ force: true });
    cy.get("#gender2").should("be.checked");
    cy.get("#gender1").should("not.be.checked");
    cy.get("#gender3").should("not.be.checked");

    // ---- Switch to Others ----
    cy.get("#gender3").check({ force: true });
    cy.get("#gender3").should("be.checked");
    cy.get("#gender1").should("not.be.checked");
    cy.get("#gender2").should("not.be.checked");

    // ---- Switch back to Male ----
    cy.get("#gender1").check({ force: true });
    cy.get("#gender1").should("be.checked");
    cy.get("#gender2").should("not.be.checked");
    cy.get("#gender3").should("not.be.checked");
  });

  it("[TC-UA-15]should allow selecting a country code and entering a phone number", () => {
    // Select country code from dropdown
    cy.get(".form-select")
      .select("+966", { force: true })
      .should("contain", "+966");

    // Enter phone number
    cy.get("#phone") // Adjust selector if needed
      .type("1234567890")
      .should("have.value", "1234567890");
  });

  it("[TC-UA-16]User is able to see a list of country codes in [Phone] expand field is clicked.", () => {
    // Select country code from dropdown
    cy.get(".form-select")
      .should("contain", "Nep +977")
      .and("contain", "+966")
      .and("contain", "+555")
      .and("contain", "+444");
  });

  it("[TC-UA-17]SignUp with invalid email", () => {
    cy.fixture("signUp").then(({ invalidUser }) => {
      cy.get("#username").clear().type(invalidUser.name);
      cy.get("#gender1").check({ force: true });
      cy.get("#dob").clear().type(invalidUser.dob);
      cy.get("#phone").clear().type(invalidUser.phone);
      cy.get("#email").clear().type(invalidUser.email);
      cy.get('app-button[text="Next"]').click();
      cy.get("div.error-message").should("contain", "Invalid Pattern");
    });
  });

  it("[TC-UA-18]Redirect to Login", () => {
    cy.get(".-login").click();
    cy.get(".container-login-text").should(
      "contain",
      "Welcome back !Please login to your account"
    );
  });
});
