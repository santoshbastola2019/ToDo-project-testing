describe("Tasks API - Delete Operations", () => {
  const baseUrl = "https://61c007e6b25c3a00173f4ffe.mockapi.io/tasks";
  it.skip("TC-TASK-DEL-03 - Delete task by ID", () => {
    const taskId = 3; // use a valid task ID

    cy.request("DELETE", `${baseUrl}/${taskId}`).then((response) => {
      expect(response.status).to.eq(200);
    });
  });

  it.skip("TC-TASK-DEL-01 - Delete all tasks", () => {
    cy.request("GET", baseUrl).then((response) => {
      expect(response.status).to.eq(200);

      const tasks = response.body;

      if (tasks.length === 0) {
        cy.log("No tasks found to delete");
      }

      tasks.forEach((task) => {
        cy.request("DELETE", `${baseUrl}/${task.id}`).then((deleteRes) => {
          expect(deleteRes.status).to.eq(200);
        });
      });
    });
  });
});
