class DashboardPage {
  headerTitle = ".oxd-topbar-header-breadcrumb h6";
  quickLaunchSection = ".oxd-grid-item";
  timeAtWorkWidget = "div"; // nanti difilter pakai contains
  employeeDistributionWidget = "div";

  visit() {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index')
  }
  interceptDashboard() {
    cy.intercept("GET", "**/dashboard/**").as("dashboardData")
  }
  interceptShortcuts() {
    cy.intercept("GET", "**/dashboard/shortcuts").as("shortcuts")
  }
  interceptTimeWidget() {
    cy.intercept("GET", "**/dashboard/time**").as("timeWidget")
  }
  interceptEmployeeDist() {
    cy.intercept("GET", "**/dashboard/employees/**").as("employeeDist")
  }
  verifyDashboardTitle() {
    cy.url().should("include", "/dashboard");
    cy.wait("@dashboardData").its("response.statusCode").should("eq", 200)
    cy.get(this.headerTitle).should("contain.text", "Dashboard")
  }
  verifyQuickLaunchSection() {
    cy.wait("@shortcuts").its("response.statusCode").should("eq", 200)
    cy.get(this.quickLaunchSection).should("exist")
  }
  verifyTimeAtWorkWidget() {
    cy.wait("@timeWidget", { timeout: 10000 })
      .its("response.statusCode")
      .should("eq", 200)
    cy.contains("Time at Work").should("be.visible")
  }
  verifyEmployeeDistributionWidget() {
    cy.wait("@employeeDist").its("response.statusCode").should("eq", 200)
    cy.contains("Employee Distribution by Sub Unit").should("be.visible")
  }
}

export default new DashboardPage();