describe("Login Test", () => {

  it("should login successfully", () => {

    cy.visit("/login");

    cy.get('[data-testid="email-input"]')
      .type("testuser@gmail.com");

    cy.get('[data-testid="password-input"]')
      .type("123456");

    cy.get('[data-testid="login-btn"]')
      .click();

    cy.url().should("include", "/");

  });

});