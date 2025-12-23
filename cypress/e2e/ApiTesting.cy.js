describe("API Testing CRUD with single fixture file", () => {
  let createdUserId;
  let userData;

  before(() => {
    cy.fixture("userData").then((data) => {
      userData = data;
    });
  });

  before(() => {
    cy.request({
      method: "POST",
      url: "https://61c007e6b25c3a00173f4ffe.mockapi.io/signup-users",
      body: userData.createUser,
    }).then((response) => {
      expect(response.status).to.equal(201);
      createdUserId = response.body.id;
    });
  });

  it("Read created user", () => {
    cy.request(
      `https://61c007e6b25c3a00173f4ffe.mockapi.io/signup-users/${createdUserId}`
    ).then((response) => {
      expect(response.status).to.equal(200);

      expect(response.body.username).to.equal(userData.createUser.username);
      expect(response.body.email).to.equal(userData.createUser.email);
      expect(response.body.phone).to.equal(userData.createUser.phone);
    });
  });

  it("Update user", () => {
    cy.request({
      method: "PUT",
      url: `https://61c007e6b25c3a00173f4ffe.mockapi.io/signup-users/${createdUserId}`,
      body: userData.updateUser,
    }).then((response) => {
      expect(response.status).to.equal(200);
    });
  });

  it("Read updated user", () => {
    cy.request(
      `https://61c007e6b25c3a00173f4ffe.mockapi.io/signup-users/${createdUserId}`
    ).then((response) => {
      expect(response.status).to.equal(200);

      expect(response.body.username).to.equal(userData.updateUser.username);
      expect(response.body.email).to.equal(userData.updateUser.email);
      expect(response.body.phone).to.equal(userData.updateUser.phone);
    });
  });

  after(() => {
    cy.request(
      "DELETE",
      `https://61c007e6b25c3a00173f4ffe.mockapi.io/signup-users/${createdUserId}`
    );
  });
});
