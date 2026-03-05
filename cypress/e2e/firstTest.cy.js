/// <reference types="cypress" />

beforeEach('Open test application', () => {
        cy.visit('/')
        cy.contains('Forms').click()
        cy.contains('Form Layouts').click()

    })

it('Hello world 1', () => {
    
    // by Tag
    cy.get('input')

    // by ID value
    cy.get('#inputEmail1')

    // by Class value
    cy.get('.input-full-width')

    // by Attribute
    cy.get('[fullwidth]')

    // by Attribute with value
    cy.get('[placeholder="Email"]')

    // by entire class value
    cy.get('[class="input-full-width size-medium status-basic shape-rectangle nb-transition"]')

    // how to combine several attribute
    cy.get('[placeholder="Email"][fullwidth]')
    cy.get('input[placeholder="Email"]')

    // find by data-cy attribute
    cy.get('[data-cy="inputEmail1"]')

})

it('Cypress Locator Methods', () => {
    // Theory
    // get() --> to find elements on the web page globally
    // find() --> to find only child elements
    // contains() --> to find web elements by text 

    cy.contains('Sign in')
    cy.contains('[status="warning"]', 'Sign in')
    cy.contains('nb-card', 'Horizontal form').find('button')
    cy.contains('nb-card', 'Using the Grid').find('.row').find('button')

})
it('Cypress Child Elements', () => {
    cy.get('nb-card').find('nb-radio-group').contains('Option 2').click()
    cy.get('nb-card nb-radio-group').contains('Option 2').click()

    cy.get('#inputEmail1').parents('form').find('button')
})

it('Parents Elemnts', () => {
    cy.get('#inputEmail1').parents('form').find('button')
    cy.contains('Using the Grid').parent().find('button')

})

it('Cypress Chain Commands', () => {

   cy.get('#inputEmail1')
   .parents('form')
   .find('button')

   cy.get('#inputEmail1')
   .parents('form')
   .find('nb-radio')
   .first()
   .should('have.text', 'Option 1')
})

it('Cypress Reusing Locators', () => {

    // THIS WILL NOT WORK!! DON"T DO LIKE THIS
    // const inputEmail1 = cy.get('#inputEmail1')
    // inputEmail1.parents('form').find('button')
    // inputEmail1.parents('form').find('nb-radio')

    // 1. Cypress Alias
    cy.get('#inputEmail1').as('inputEmail1')
    cy.get('@inputEmail1').parents('form').find('button')
    cy.get('@inputEmail1').parents('form').find('nb-radio')

    // 2. Cypress Then() method

    })

    it('Extracting Values', ()=> {

    // 1. Using JQuery method
    cy.get('[for="exampleInputEmail1"]').then(label => {
        const emailLabel = label.text();
        console.log(emailLabel)
    })

    // 2. Using invoke command
    cy.get('[for="exampleInputEmail1"]').invoke('text').then(emailLabel => {
        console.log(emailLabel)
    })

    cy.get('[for="exampleInputEmail1"]').invoke('text').as('emailLabel')

    })

    it('Cypress Assertion', () => {

        cy.get('[for="exampleInputEmail1"]').should('contain', 'Email')

        cy.get('[for="exampleInputEmail1"]').then(label => {
            expect(label).to.contain('Email')
        })
    })

    it.only('Cypress Timeout', ()=> {
        cy.contains('Modal & Overlays').click()
        cy.contains('Dialog').click()

        cy.contains('Open with delay 10 seconds').click()    // increased defaultCommandTimeout to 11 seconds
        cy.get('nb-dialog-container nb-card-header', {timeout: 11000})
        .should('have.text', 'Friendly reminder')  
    })