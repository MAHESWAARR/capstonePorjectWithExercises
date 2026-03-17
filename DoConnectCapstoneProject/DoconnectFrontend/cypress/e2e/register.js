describe("Register Test", () => {

  it("should register a new user", () => {

    cy.visit("/register");

    cy.get('[data-testid="name-input"]').type("Mahi");
    cy.get('[data-testid="email-input"]').type("mahi123@test.com");
    cy.get('[data-testid="password-input"]').type("123456");

    cy.get('[data-testid="register-btn"]').click();

    cy.url().should("include", "/login");

  });

});