import dashboardPage from "../support/pageObjects/dashboardPage.cy"
import loginPage from "../support/pageObjects/loginPage.cy"
import loginData from "../fixtures/loginData.json"

describe("Running Dashboard Page", () => {
    beforeEach(() => {
      loginPage.visit()
      loginPage.inputUsername(loginData.validUsername)
      loginPage.inputPassword(loginData.validPassword)
      loginPage.clickLgnBtn()
      loginPage.assertionLogin()
    })

    it("Dashboard title", () => {
      dashboardPage.interceptDashboard()
      dashboardPage.verifyDashboardTitle()
    });

    it("Quick Launch section", () => {
      dashboardPage.interceptShortcuts()
      dashboardPage.verifyQuickLaunchSection()
    });

    it("Time at Work widget", () => {
      dashboardPage.interceptTimeWidget()
      dashboardPage.verifyTimeAtWorkWidget()
    });

    it("Employee Distribution widget", () => {
      dashboardPage.interceptEmployeeDist()
      dashboardPage.verifyEmployeeDistributionWidget()
    });
})