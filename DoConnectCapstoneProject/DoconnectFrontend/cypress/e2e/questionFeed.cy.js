describe("Question Feed", () => {

  it("should display questions", () => {

    cy.visit("/");

    cy.contains("Questions").should("exist");

  });

});