Cypress.Commands.add("Login", (email, password) => {
  cy.get("#email").clear().type(email);
  cy.get("#password").clear().type(password);
  cy.get('app-button[text="Login"]').click();
});

Cypress.Commands.add("signUp", (userType = "validUser") => {
  cy.visit("/");
  cy.get(".create-account").click();

  cy.fixture("signUp").then((data) => {
    const user = data[userType];

    cy.get("#username").clear().type(user.name);
    cy.get("#gender1").check();
    cy.get("#dob").clear().type(user.dob);
    cy.get("#phone").clear().type(user.phone);
    cy.get("#email").clear().type(user.email);
  });
});

Cypress.Commands.add("goToSetPasswordPage", (userType = "validUser") => {
  cy.visit("/");
  cy.get(".create-account").click();

  cy.fixture("signUp").then((data) => {
    const user = data[userType];

    cy.get("#username").clear().type(user.name);
    cy.get("#gender1").check({ force: true });
    cy.get("#dob").clear().type(user.dob);
    cy.get("#phone").clear().type(user.phone);
    cy.get("#email").clear().type(user.email);
  });

  cy.get('app-button[text="Next"]').click();
});

Cypress.Commands.add("setPassword", (type = "valid") => {
  cy.fixture("setPassword").then((passwordData) => {
    let password, confirmPassword;

    switch (type) {
      case "valid":
        password = passwordData.validPassword;
        confirmPassword = passwordData.confirmPassword;
        break;
      case "mismatch":
        password = passwordData.validPassword;
        confirmPassword = passwordData.mismatchPassword;
        break;
      case "short":
        password = passwordData.invalidPassword;
        confirmPassword = passwordData.invalidPassword;
        break;
      case "noSpecialChar":
        password = passwordData.noCharacterPassword;
        confirmPassword = passwordData.noCharacterPassword;
        break;
      case "noNumber":
        password = passwordData.noNumberPassword;
        confirmPassword = passwordData.noNumberPassword;
        break;
      case "noCapital":
        password = passwordData.noCapitalPassword;
        confirmPassword = passwordData.noCapitalPassword;
        break;
      default:
        password = passwordData.validPassword;
        confirmPassword = passwordData.confirmPassword;
    }

    cy.get("#password").clear().type(password);
    cy.get("#confirmpassword").clear().type(confirmPassword);
  });
});
