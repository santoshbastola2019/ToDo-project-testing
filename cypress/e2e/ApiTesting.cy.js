describe("API Testing CRUD with single fixture file", () => {
  let createdUserId;
  let userData;

  before(() => {
    cy.fixture("userData").then((data) => {
      cy.log(data);
      userData = data;
      cy.request({
        method: "POST",
        url: userData.baseUrl,
        body: userData.createUser,
      }).then((response) => {
        expect(response.status).to.eq(201);
        createdUserId = response.body.id;
      });
    });
  });

  it("Read created user", () => {
    cy.request(`${userData.baseUrl}/${createdUserId}`).then((response) => {
      expect(response.status).to.eq(200);

      expect(response.body.username).to.eq(userData.createUser.username);
      expect(response.body.email).to.eq(userData.createUser.email);
      expect(response.body.phone).to.eq(userData.createUser.phone);
    });
  });

  it("Update user", () => {
    cy.request({
      method: "PUT",
      url: `${userData.baseUrl}/${createdUserId}`,
      body: userData.updateUser,
    }).then((response) => {
      expect(response.status).to.eq(200);
    });
  });

  it("Read updated user", () => {
    cy.request(`${userData.baseUrl}/${createdUserId}`).then((response) => {
      expect(response.status).to.eq(200);

      expect(response.body.username).to.eq(userData.updateUser.username);
      expect(response.body.email).to.eq(userData.updateUser.email);
      expect(response.body.phone).to.eq(userData.updateUser.phone);
    });
  });

  after(() => {
    cy.request({
      method: "DELETE",
      url: `${userData.baseUrl}/${createdUserId}`,
    }).then((response) => {
      expect(response.status).to.eq(200);
    });
  });
});
