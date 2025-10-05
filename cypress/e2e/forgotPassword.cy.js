import forgotPasswordPage from "../support/pageObjects/forgotPasswordPage.cy"
import loginPage from "../support/pageObjects/loginPage.cy"
import loginData from "../fixtures/loginData.json"

describe('OrangeHRM Forgot Password', () => {
  it('Send: Reset Password Link and Return to Login', () => {
    loginPage.visit()
    forgotPasswordPage.forgotYourPassword()
    forgotPasswordPage.visit()

    cy.intercept('GET', 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/sendPasswordReset').as('sendPasswordRequest')

    forgotPasswordPage.inputUsername(loginData.validUsername)
    forgotPasswordPage.clickSubmitBtn()

    cy.wait('@sendPasswordRequest', {timeout: 10000}).then((interception) => {
            expect(interception.response.statusCode).to.eq(200)
            expect(interception.request.body).to.eq(loginData.validUsername)
           });

    cy.contains('Reset Password link sent successfully').should('be.visible')

    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    cy.get('input[name="username"]').should('be.visible')
  })
})