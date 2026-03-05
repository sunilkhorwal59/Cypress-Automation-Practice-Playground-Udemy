/// <reference types="cypress" />

beforeEach('Open test application', () => {
        cy.visit('/')

})

// it('Input fields', () => {
//         cy.contains('Forms').click()
//         cy.contains('Form Layouts').click()

//         let name = 'Sunil'
//         cy.get('#inputEmail1').type('hello@test.com', {delay: 200}).clear().type(`${name}@test.com`)
//        // cy.contains('nb-card', 'Using the Grid').contains('Email').type(`${name}@test.com`) // clear() method works only with input and textarea elements not for labels

//         cy.get('#inputEmail1').should('have.value', `${name}@test.com`).clear().type('test@dummy.com')

//         cy.contains('Auth').click()
//         cy.contains('Login').click()

//         cy.get('#input-email').type('test@dummy.com')
//         cy.get('#input-password').type('test1234{enter}')
// })

// it('Radio buttons', () => {
       
//         cy.contains('Forms').click()
//         cy.contains('Form Layouts').click()

//         cy.contains('nb-card', 'Using the Grid').find('[type="radio"]').then(radioButtons => {
//                 cy.wrap(radioButtons).eq(0).check({force: true}).should('be.checked') // Bypasses the actionability checks and forces the element to be checked 
//                 cy.wrap(radioButtons).eq(1).check({force: true})
//                 cy.wrap(radioButtons).eq(0).should('not.be.checked') // Asserts that the first radio button is not checked
//                 cy.wrap(radioButtons).eq(2).should('be.disabled') // Asserts that the fourth radio button is disabled

//                 cy.contains('nb-card', 'Using the Grid').contains('Option 1').click() // Clicks on the label associated with the first radio button, which should check it
                

//         })

it('Checkboxes', () => {

        cy.contains('Modal & Overlays').click();

        cy.contains('Toastr').click();

        cy.get('[type="checkbox"]').check({force: true})
        cy.get('[type="checkbox"]').should('be.checked') // Asserts that all checkboxes are checked

        
})
         

it('Dropdown', () => {

        cy.contains('Modal & Overlays').click();

        cy.contains('Toastr').click();

        // Native dropdown
        cy.contains('div', 'Toast type:').find('select').select('info').should('have.value', 'info') // Asserts that the select element has the value 'info'

        // Custom dropdown
        cy.contains('div', 'Position:').find('nb-select').click() // Clicks on the custom dropdown to open it
        cy.get('.option-list').contains('top-end').click() // Clicks on the option with the text 'top-end' in the dropdown list
        cy.contains('div', 'Position:').find('nb-select').should('have.text', 'top-end') // Asserts that the custom dropdown now displays 'top-end' as the selected option

        })

it('tooltips', () => {

        cy.contains('Modal & Overlays').click();
        cy.contains('Tooltip').click();

        cy.contains('button', 'Top').trigger('mouseenter') // Triggers the mouseenter event on the button with the text 'TOP' to show the tooltip
        cy.get('nb-tooltip').should('have.text', 'This is a tooltip') // Asserts that the tooltip element has the text 'This is a tooltip'
})

it('Dialog Boxes', () => {

        cy.contains('Tables & Data').click();
        cy.contains('Smart Table').click();

        // 1. Using Cypress built-in confirm event listener to handle the confirmation dialog
        // cy.get('.nb-trash').first().click() // Clicks on the first trash icon to trigger the delete confirmation dialog
        // cy.on('window:confirm', confirm => {
        // expect(confirm).to.equal('Are you sure you want to delete?') // Asserts that the confirmation dialog has the expected text
        // })

        // 2. Using Cypress stub to handle the confirmation dialog
        cy.window().then(win => {
                cy.stub(win, 'confirm').as('dialogBox').returns(true)
        })

        cy.get('.nb-trash').first().click()
        cy.get('@dialogBox').should('be.calledWith', 'Are you sure you want to delete?') // Asserts that the confirmation dialog was called with the expected text
})

it('Web Tables', () => {

        cy.contains('Tables & Data').click();
        cy.contains('Smart Table').click();

        // // 1. How to find by Text and then click on the edit button for that row
        // cy.get('tbody').contains('tr', 'Larry').then(tableRow => {
        //         cy.wrap(tableRow).find('.nb-edit').click() // Clicks on the edit button for the row containing 'Larry'
        //         cy.wrap(tableRow).find('[placeholder="Age"]').clear().type('35') // Clears the age input field and types '35')
        //         cy.wrap(tableRow).find('.nb-checkmark').click() // Clicks on the checkmark button to save the changes
        //         cy.wrap(tableRow).find('td').eq(6).should('have.text', '35') // Asserts that the age column for the edited row now has the text '35'
        // })

        // 2. How to find by Index and then click + on the create new record in row

        // cy.get('.nb-plus').click() // Clicks on the plus icon to add a new record
        // cy.get('thead tr').eq(2).then(tableRow => {
        //         cy.wrap(tableRow).find('[placeholder="First Name"]').type('John') // Types 'John' into the first name input field\
        //         cy.wrap(tableRow).find('[placeholder="Last Name"]').type('Smith') // Types 'Smith' into the last name input field
        //         cy.wrap(tableRow).find('[placeholder="Username"]').type('johnsmith') // Types 'johnsmith' into the username input field
        //         cy.wrap(tableRow).find('[placeholder="E-mail"]').type('johnsmith@example.com') // Types 'johnsmith@example.com' into the email input field
        //         cy.wrap(tableRow).find('[placeholder="Age"]').type('20') // Types '20' into the age input field
        //         cy.wrap(tableRow).find('.nb-checkmark').click() // Clicks on the checkmark button to save the new record
        // })
        // cy.get('tbody tr').first().find('td').then(tableColumns => {
        //         cy.wrap(tableColumns).eq(2).should('have.text', 'John') // Asserts that the first name column for the new record has the text 'John'
        //         cy.wrap(tableColumns).eq(3).should('have.text', 'Smith') // Asserts that the last name column for the new record has the text 'Smith'
        //         cy.wrap(tableColumns).eq(4).should('have.text', 'johnsmith') // Asserts that the username column for the new record has the text 'johnsmith'
        //         cy.wrap(tableColumns).eq(5).should('have.text', 'johnsmith@example.com') // Asserts that the email column for the new record has the text 'johnsmith@example.com'
        //         cy.wrap(tableColumns).eq(6).should('have.text', '20') // Asserts that the age column for the new record has the text '20'
        //         })


        // 3. Looping through the rows

        const ages = [20, 30, 40, 200]

        cy.wrap(ages).each(age => {
          
        cy.get('[placeholder="Age"]').clear().type(age)
        cy.wait(500) // Waits for 500 milliseconds to allow the table to update with the filtered results
        cy.get('tbody tr').each(tableRow => {
           if(age == 200) {
                cy.get('tbody').should('contain.text', 'No data found') // Asserts that the table displays 'No data found' when filtering with an age that does not exist in the table
           } else { 
                cy.wrap(tableRow).find('td').last().should('have.text', age) // Asserts that the last column (age) for each row has the text 'age'    
            }
        })

        })
        // cy.get('[placeholder="Age"]').type(20)
        // cy.wait(500) // Waits for 500 milliseconds to allow the table to update with the filtered results
        // cy.get('tbody tr').each(tableRow => {
        // cy.wrap(tableRow).find('td').last().should('have.text', '20') // Asserts that the last column (age) for each row has the text '20'    
        // })     
})


it('Datepicker', () => {

        cy.contains('Forms').click();
        cy.contains('Datepicker').click();

        let dateToAssert; // Declare in outer scope
        
        function selectDateFromCurrentDay(Day) {
                let date = new Date()
                date.setDate(date.getDate() + Day) // Sets the date to 'Day' days in the future
                let futureDay = date.getDate() // Gets the day of the month for the future date
                let futureMonthLong = date.toLocaleDateString('en-US', {month: 'long'}) // Gets the full month name for the future date
                let futureMonthShort = date.toLocaleDateString('en-US', {month: 'short'}) // Gets the abbreviated month name for the future date
                let futureYear = date.getFullYear() // Gets the year for the future date
                dateToAssert = `${futureMonthShort} ${futureDay}, ${futureYear}` // Constructs the expected date string in the format 'Feb 25, 2026'

                cy.get('nb-calendar-view-mode').invoke('text').then(calenderMonthAndYear => {
                        if(!calenderMonthAndYear.includes(futureMonthLong) || !calenderMonthAndYear.includes(futureYear)){
                                cy.get('[data-name="chevron-right"]').click() // Clicks on the right arrow button to navigate to the next month in the datepicker
                                selectDateFromCurrentDay(Day) // Recursively calls the function to check the month and year again until the desired month and year are displayed 
                        } else {
                                cy.get('.day-cell.ng-star-inserted').contains(futureDay).click() // Clicks on the day cell in the datepicker that matches the future day
                        }
                })
        }

        cy.get('[placeholder="Form Picker"]').then(input => {
                cy.wrap(input).click() // Clicks on the datepicker input field to open the datepicker
                selectDateFromCurrentDay(200) // Calls the function to select the date from the datepicker
                cy.wrap(input).should('have.value', dateToAssert) // Asserts that the datepicker input field now has the value set
        })


})

it('Slider', () => {

        cy.get('[tabtitle="Temperature"] circle')
           .invoke('attr','cx', '267.38')
           .invoke('attr', 'cy', '170.58')
           .click()

        cy.get('[class ="value temperature h1"]').should('contain.text', '28')
})

it.only('drag and drop', () => {

        cy.contains('Extra Components').click();
        cy.contains('Drag & Drop').click();

        cy.get('#todo-list div').first().trigger('dragstart')
        cy.get('#drop-list').trigger('drop')

})


