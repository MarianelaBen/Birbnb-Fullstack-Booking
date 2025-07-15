describe('E2E crear reserva Test', () => {
    it('Inicio sesion, creo reserva', () => {

        cy.visit('http://localhost:3000/?page=1')

        cy.contains('button.call-to-action-button', '¡Inicia sesión o registrate!').click()
        cy.get('.modal').should('be.visible')

        cy.get('input[name="email"]').type('valen111@gmail.com') 
        cy.get('input[name="password"]').type('test')


        cy.contains('button', 'Iniciar sesión').click()
        cy.get('.modal').should('not.exist')

        cy.get('button#user-menu-dropdown-basic', { timeout: 10000 })
            .should('be.visible')
            .click()

        // Verificar que inicie sesion
        cy.get('.dropdown-menu:visible').first().within(() => {
            cy.contains('Valen').should('exist')
            cy.contains('Mis reservas').should('exist')
            cy.contains('Cerrar sesión').should('exist')
        })


        cy.get('.alojamientos-carousel')
            .find('.alojamiento-card')
            .first()
            .click()


        cy.get('#fechaStart')
            .click()
            .type('2025-07-24')


        cy.get('#fechaEnd')
            .click()
            .type('2025-07-25')


        cy.get('.botonDeReservar').should('be.visible').click()

        cy.contains('.btn-accion', 'Continuar').should('be.visible').click()
      

        cy.contains('.btn-accion', '🏠 Ir al menú de inicio').should('be.visible').click()


    })
})

