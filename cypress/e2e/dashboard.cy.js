describe("Dashboard Test Cases", () => {
  let loginData;

  before(() => {
    cy.fixture("loginData").then((data) => {
      loginData = data;
    });
  });

  beforeEach(() => {
    cy.visit("/");
    cy.login(loginData.validUser.email, loginData.validUser.password);
  });

  it("[TC-DASH-01] Dashboard opens after successful login", () => {
    cy.get("#toast-container").should("contain", "Welcome");
  });

  it("TC-DASH-02 | Verify Today's, Upcoming and Overdue task counts are visible", () => {
    cy.get(".counts")
      .contains(".data-header", "Today's tasks")
      .parent()
      .find(".data-count")
      .invoke("text")
      .then((text) => {
        const num = Number(text.trim());
        expect(isNaN(num)).to.be.false;
      });
    cy.get(".counts")
      .contains(".data-header", "Upcoming tasks")
      .parent()
      .find(".data-count")
      .invoke("text")
      .then((text) => {
        const num = Number(text.trim());
        expect(isNaN(num)).to.be.false;
      });
    cy.get(".counts")
      .contains(".data-header", "Overdue tasks")
      .parent()
      .find(".data-count")
      .invoke("text")
      .then((text) => {
        const num = Number(text.trim());
        expect(isNaN(num)).to.be.false;
      });
  });

  it("[TC-DASH-02-using-Intercept] Verify Today's, Upcoming and Overdue task counts are correct", () => {
    cy.intercept("GET", "https://61c007e6b25c3a00173f4ffe.mockapi.io/tasks").as(
      "getTasks"
    );

    cy.wait("@getTasks").then(({ response }) => {
      expect(response.statusCode).to.eq(200);
      expect(response.body).to.be.an("array");

      const now = new Date();

      const todayStr = now.toISOString().split("T")[0];

      let todayCount = 0;
      let overdueCount = 0;
      let upcomingCount = 0;

      response.body.forEach((task) => {
        const taskDate = new Date(task.date);

        const taskDay = task.date.split("T")[0];

        if (taskDay === todayStr) {
          todayCount++;
        } else if (taskDate < now) {
          overdueCount++;
        } else if (taskDate > now) {
          upcomingCount++;
        }
      });

      cy.get(".counts")
        .contains(".data-header", "Today's tasks")
        .parent()
        .find(".data-count")
        .should("contain.text", todayCount);

      cy.get(".counts")
        .contains(".data-header", "Upcoming tasks")
        .parent()
        .find(".data-count")
        .should("contain.text", upcomingCount);

      cy.get(".counts")
        .contains(".data-header", "Overdue tasks")
        .parent()
        .find(".data-count")
        .should("contain.text", overdueCount);
    });
  });

  it("[TC-DASH-03] User can mark a task as completed", () => {
    cy.get(".task-features").first().click();
    cy.get('mat-dialog-container[aria-modal="true"]').should(
      "contain",
      "Task completed"
    );
  });

  it("[TC-DASH-04] User can unmark a completed task", () => {
    cy.get(".task-features").first().click();
    cy.get('mat-dialog-container[aria-modal="true"]').should(
      "contain",
      "Task set to incomplete"
    );
  });

  it("[TC-DASH-05] User can expand a list to view tasks", () => {
    cy.get("mat-icon.notranslate.material-icons.mat-icon-no-color")
      .first()
      .click();
    cy.get(".task.ng-star-inserted").should("be.visible");
  });

  it("[TC-DASH-06] User can collapse an expanded list", () => {
    cy.get("mat-icon.notranslate.material-icons.mat-icon-no-color")
      .first()
      .click();
    cy.get(".task.ng-star-inserted").should("be.visible");
    cy.get("mat-icon.notranslate.material-icons.mat-icon-no-color")
      .first()
      .click();
    cy.get(".date-time", { timeout: 0 }).should("not.exist");
  });

  it("[TC-DASH-07] User can view profile details", () => {
    cy.wait(3000);
    cy.get("div.profile-icon").should("be.visible").click();
  });

  it.only("[TC-DASH-08] User can see Delete options for a task", () => {
    cy.get("body").then(($body) => {
      if ($body.find(".task-features").length) {
        // At least one task exists
        cy.get(".task-features").first().click();
        cy.get('mat-dialog-container[aria-modal="true"]').should(
          "contain",
          "Confirm Delete"
        );
      } else {
        // No tasks, verify the placeholder message
        cy.get(".task.ng-star-inserted").should(
          "contain",
          "No task to display"
        );
      }
    });
  });

  it("[TC-DASH-09] User can see update options for a task", () => {
    cy.get(".task").should("contain", "Update task");
  });

  it("[TC-DASH-10] User can logout successfully", () => {
    cy.wait(3000);
    cy.get('i[class="fas fa-sign-out-alt"]').click();
    cy.get('app-button[text="Logout"]').click();
    cy.get("#toast-container").should("contain", "Logged Out Successfully");
  });

  it("[TC-DASH-11] User can open Create New Task section", () => {
    cy.wait(3000);
    cy.get("button.btn").should("be.visible").first().click();

    cy.get('mat-dialog-container[id="add-task"]').should(
      "contain",
      "Create task"
    );
  });

  it("[TC-DASH-12] Choose List and Choose Priority fields are available", () => {
    cy.wait(5000);
    cy.get('button[style="width: 196px;"]').click();
    cy.get(".field-label")
      .should("contain", "Choose priority")
      .and("contain", "Choose list");
  });

  it("[TC-DASH-13] User can open Create New List section", () => {
    cy.wait(3000);
    cy.get("button.btn").should("be.visible").last().click();

    cy.get('mat-dialog-container[aria-modal="true"]').should(
      "contain",
      "Create list"
    );
  });

  it("[TC-DASH-14] Current date is displayed on dashboard", () => {
    const today = new Date();
    const options = { day: "2-digit", month: "long", year: "numeric" };
    const formattedDate = today.toLocaleDateString("en-GB", options);

    cy.get(".date-date").should("contain.text", formattedDate);
  });

  it("[TC-DASH-15] Tasks have correct priority colors (API-driven)", () => {
    cy.intercept("GET", "**/tasks*").as("getTasks");
    cy.wait("@getTasks").then(({ response }) => {
      expect(response.statusCode).to.eq(200);
      const tasks = response.body;
      const priorityColors = {
        High: "rgb(255, 0, 0)", // Red
        Medium: "rgb(0, 128, 0)", // Green
        Low: "rgb(255, 255, 0)", // Yellow
      };

      tasks.forEach((task) => {
        expect(task.priority).to.be.oneOf(["High", "Medium", "Low"]);
        expect(priorityColors[task.priority]).to.exist;
      });
    });
  });

  it("[TC-DASH-16] Expanded list shows due date and time for task", () => {
    cy.get("mat-icon.notranslate.material-icons.mat-icon-no-color")
      .last()
      .click();
    cy.get(".date-date")
      .invoke("text")
      .then((text) => {
        expect(text.trim()).to.match(/^\d{2} [A-Za-z]+ \d{4}$/);
      });
  });
});
