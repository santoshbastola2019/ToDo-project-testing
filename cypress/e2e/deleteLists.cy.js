describe("Lists API - Delete Operations", () => {
  const baseUrl = "https://61c007e6b25c3a00173f4ffe.mockapi.io/lists";

  it.skip("TC-LIST-DEL-01 - Delete all lists", () => {
    cy.request("GET", baseUrl).then((response) => {
      expect(response.status).to.eq(200);

      const lists = response.body;

      if (lists.length === 0) {
        cy.log("No lists found to delete");
      }

      lists.forEach((list) => {
        cy.request("DELETE", `${baseUrl}/${list.id}`).then((deleteRes) => {
          expect(deleteRes.status).to.eq(200);
        });
      });
    });
  });

  it.skip("TC-LIST-DEL-01 - Delete list by ID", () => {
    const listId = 1; // use a valid list ID

    cy.request("DELETE", `${baseUrl}/${listId}`).then((response) => {
      expect(response.status).to.eq(200);
    });
  });
});
