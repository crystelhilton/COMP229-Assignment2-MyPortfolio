describe("portfolio-recording", () => {
  it("tests portfolio-recording", () => {
    cy.viewport(763, 695);
    cy.visit("http://localhost:5173/");
    cy.get("nav a:nth-of-type(2)").click();
    cy.get("a:nth-of-type(3)").click();
    cy.get("a:nth-of-type(4)").click();
    cy.get("a:nth-of-type(5)").click();
    cy.get("a:nth-of-type(6)").click();
    cy.get("#firstName").click();
    cy.get("#firstName").type("crystel");
    cy.get("#lastName").click();
    cy.get("#lastName").type("h");
    cy.get("#contactNumber").click();
    cy.get("#contactNumber").type("2567899890");
    cy.get("#email").click();
    cy.get("#email").type("crystel@example.com");
    cy.get("#message").click();
    cy.get("#message").type("Interview Request");
    cy.get("button").click();
  });
});
//# recorderSourceMap=BCBDBEBFBGBHBIBJBKBLBMBNBOBPBQBRARBSBTBUAUBVB
