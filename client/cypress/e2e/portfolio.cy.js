describe('My Portfolio', () => {
  it('loads the home page', () => {
    cy.visit('/')
    cy.contains('CRYSTEL HILTON')
    cy.contains('Connecting healthcare')
  })

  it('goes to each page from the navbar', () => {
    cy.visit('/')
    cy.get('.nav-links').contains('About').click()
    cy.url().should('include', '/about')
    cy.contains('h1', 'Crystel Hilton')

    cy.get('.nav-links').contains('Projects').click()
    cy.url().should('include', '/projects')

    cy.get('.nav-links').contains('Education').click()
    cy.url().should('include', '/education')

    cy.get('.nav-links').contains('Services').click()
    cy.url().should('include', '/services')

    cy.get('.nav-links').contains('Contact').click()
    cy.contains('h1', "Let's connect.")
  })

  it('shows the sign in and sign up forms', () => {
    cy.visit('/signin')
    cy.contains('h1', 'Sign In')
    cy.visit('/signup')
    cy.contains('h1', 'Sign Up')
  })

  it('sends a message from the contact form', () => {
    cy.visit('/contact')
    cy.get('#firstName').type('Test')
    cy.get('#lastName').type('User')
    cy.get('#contactNumber').type('4165550123')
    cy.get('#email').type('test@example.com')
    cy.get('#message').type('Hello, this is a Cypress test.')
    cy.get('form button[type="submit"]').click()
    cy.contains('Thank you, your message was sent.')
  })
})
