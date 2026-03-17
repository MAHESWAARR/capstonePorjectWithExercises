describe("Logout", () => {

  it("should logout user", () => {

    cy.visit("/");

    cy.get('[data-testid="logout-btn"]').click();

    cy.url().should("include", "/login");

  });

});