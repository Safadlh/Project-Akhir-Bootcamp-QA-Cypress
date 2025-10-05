import loginPage from "../support/pageObjects/loginPage.cy";
import loginData from "../fixtures/loginData.json";

describe('OrangeHRM Login Test', () => {
  
  beforeEach(() => {
    loginPage.visit()
    loginPage.interceptLogin()
  })

  it('Login with valid username and valid password', () => {
    loginPage.inputUsername(loginData.validUsername)
    loginPage.inputPassword(loginData.validPassword)
    loginPage.clickLgnBtn()
    loginPage.waitLoginSuccess()
    loginPage.assertionLogin()
  })

  it('Login with invalid username and valid password', () => {
    loginPage.inputUsername(loginData.invalidUsername)
    loginPage.inputPassword(loginData.validPassword)
    loginPage.clickLgnBtn()
    loginPage.waitLoginFailed()
    loginPage.assertionLoginFailed()
  })

  it('Login with valid username and invalid password', () => {
    loginPage.inputUsername(loginData.validUsername)
    loginPage.inputPassword(loginData.invalidPassword)
    loginPage.clickLgnBtn()
    loginPage.waitLoginFailed()
    loginPage.assertionLoginFailed()
  })

  it('Login with invalid username and invalid password', () => {
    loginPage.inputUsername(loginData.invalidUsername)
    loginPage.inputPassword(loginData.invalidPassword)
    loginPage.clickLgnBtn()
    loginPage.waitLoginFailed()
    loginPage.assertionLoginFailed()
  })

  it('Login with empty username and valid password', () => {
    loginPage.inputPassword(loginData.validPassword)
    loginPage.clickLgnBtn()
    loginPage.assertionLoginRequired()
  })
})