class forgotPasswordPage {
    visit(){
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/requestPasswordResetCode')
    }
    forgotYourPassword(){
        cy.contains('Forgot your password?').should('be.visible')
        cy.contains('Forgot your password?').click()
    }
    inputUsername(username){
        cy.get('input[name="username"]').type(username)
    }
    clickSubmitBtn(){
        cy.get('button[type="submit"].oxd-button--secondary').click()
    }
    assertionLogin(){
        cy.url().should('include', '/dashboard')
        cy.contains('Dashboard').should('be.visible')
    }
}
export default new forgotPasswordPage()