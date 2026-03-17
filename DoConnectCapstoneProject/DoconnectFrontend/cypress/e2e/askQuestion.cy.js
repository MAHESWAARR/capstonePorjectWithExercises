describe("Post Question", () => {

  it("should allow user to post question", () => {

    cy.visit("/ask");

    cy.get('[data-testid="title-input"]')
      .type("How to use React Context?");

    cy.get('[data-testid="description-input"]')
      .type("Explain React Context with example.");

    cy.get('[data-testid="submit-question"]')
      .click();

    cy.contains("Question posted").should("exist");

  });

});