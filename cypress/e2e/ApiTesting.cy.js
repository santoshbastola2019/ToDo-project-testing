describe("API Testing CRUD with hooks and fixtures", () => {
  let createdUserId;

  // Create user before all tests

  before(() => {
    cy.fixture("createUser").then((userData) => {
      cy.request({
        method: "POST",
        url: "https://61c007e6b25c3a00173f4ffe.mockapi.io/signup-users",
        body: userData,
      }).then((response) => {
        expect(response.status).to.equal(201);
        createdUserId = response.body.id;
        cy.log(`Created user ID: ${createdUserId}`);
      });
    });
  });

  // Get all Users
  it("Get all users", () => {
    cy.request({
      method: "GET",
      url: "https://61c007e6b25c3a00173f4ffe.mockapi.io/signup-users",
    }).then((response) => {
      expect(response.status).to.equal(200);
      expect(response.body).to.be.an("array");
      expect(response.body.length).to.be.greaterThan(0);

      cy.log(`👥 Total users: ${response.body.length}`);

      const firstUser = response.body[0];
      cy.log(`First User Username: ${firstUser.username}`);
      cy.log(`First User Email: ${firstUser.email}`);
    });
  });

  // Read the created user (verify original data)

  it("Read the created user", () => {
    cy.request({
      method: "GET",
      url: `https://61c007e6b25c3a00173f4ffe.mockapi.io/signup-users/${createdUserId}`,
    }).then((response) => {
      expect(response.status).to.equal(200);
      cy.log(JSON.stringify(response.body));
      console.log(response.body);

      cy.fixture("createUser").then((userData) => {
        expect(response.body.username).to.equal(userData.username);
        expect(response.body.email).to.equal(userData.email);
        expect(response.body.phone).to.equal(userData.phone);
      });
    });
  });

  //   // Update the created user

  it("Update the created user", () => {
    cy.fixture("updateUser").then((updatedData) => {
      cy.request({
        method: "PUT",
        url: `https://61c007e6b25c3a00173f4ffe.mockapi.io/signup-users/${createdUserId}`,
        body: updatedData,
      }).then((response) => {
        expect(response.status).to.equal(200);
        cy.log(JSON.stringify(response.body));
        console.log(response.body);

        // Assert updated fields
        expect(response.body.username).to.equal(updatedData.username);
        expect(response.body.email).to.equal(updatedData.email);
        expect(response.body.phone).to.equal(updatedData.phone);
      });
    });
  });

  // Read the updated user (verify updated data)

  it("Read the updated user", () => {
    cy.request({
      method: "GET",
      url: `https://61c007e6b25c3a00173f4ffe.mockapi.io/signup-users/${createdUserId}`,
    }).then((response) => {
      expect(response.status).to.equal(200);
      cy.log(JSON.stringify(response.body));
      console.log(response.body);

      cy.fixture("updateUser").then((updatedData) => {
        expect(response.body.username).to.equal(updatedData.username);
        expect(response.body.email).to.equal(updatedData.email);
        expect(response.body.phone).to.equal(updatedData.phone);
      });
    });
  });

  //  Cleanup after all tests

  after(() => {
    if (createdUserId) {
      cy.request({
        method: "DELETE",
        url: `https://61c007e6b25c3a00173f4ffe.mockapi.io/signup-users/${createdUserId}`,
      }).then((response) => {
        expect(response.status).to.equal(200);
        cy.log(`Deleted user ID: ${createdUserId}`);
        createdUserId = null;
      });
    }
  });
});
