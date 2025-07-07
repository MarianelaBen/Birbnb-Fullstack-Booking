describe('E2E crear reserva Test', () => {
    it('Inicio sesion, creo reserva', () => {
        cy.visit('http://localhost:3000/?page=1')

        cy.contains('button.call-to-action-button', '¡Inicia sesión o registrate!').click()

        cy.get('.modal').should('be.visible')

        cy.get('input[name="email"]').type('valen@gmail.com')
        cy.get('input[name="password"]').type('test')


        cy.contains('button', 'Iniciar sesión').click()

        cy.get('.modal').should('not.exist')


        cy.get('.alojamientos-container')
            .find('a[href^="/alojamientos/"] > .card > .card-image')
            .first()
            .click()

        cy.get('#fechaStart')
            .click()
            .type('2025-07-10') 
            //.trigger('change')

        cy.get('#fechaEnd')
            .click()
            .type('2025-07-20') 
            //.trigger('change')

        cy.get('.botonDeReservar').should('be.visible').click()


    })
})

