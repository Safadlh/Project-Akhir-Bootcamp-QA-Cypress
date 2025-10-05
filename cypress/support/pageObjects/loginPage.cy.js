class LoginPage {
  usernameInput = 'input[name="username"]';
  passwordInput = 'input[name="password"]';
  loginBtn = 'button[type="submit"]';

  visit() {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
  }
  inputUsername(username) {
    cy.get(this.usernameInput).clear().type(username)
  }
  inputPassword(password) {
    cy.get(this.passwordInput).clear().type(password)
  }
  clickLgnBtn() {
    cy.get(this.loginBtn).click()
  }

  interceptLogin() {
    cy.intercept('POST', '/web/index.php/auth/validate').as('loginRequest')
  }
  waitLoginSuccess() {
    cy.wait('@loginRequest', {timeout: 10000}).its('response.statusCode').should('eq', 200)
  }
  waitLoginFailed() {
    cy.wait('@loginRequest', {timeout: 10000}).its('response.statusCode').should('eq', 401)
  }

  assertionLogin() {
    cy.url().should('include', '/dashboard')
    cy.contains('Dashboard').should('be.visible')
  }
  assertionLoginFailed() {
    cy.contains('Invalid credentials').should('be.visible')
  }
  assertionLoginRequired() {
    cy.get('form').should('contain.text', 'Required')
  }
}

export default new LoginPage()
