import { test as base } from "@playwright/test";
import { LoginPage } from "../pages/auth/LoginPage";
import { DashboardPage } from "../pages/dashboard/DashboardPage";
import { UserManagement } from "../pages/admin/UserManagement";
import { credentials } from "../data/credentials";

type Fixtures = {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
  adminPage: UserManagement;
  loggedInPage: DashboardPage; // dashboard after auto-login
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },
  adminPage: async ({ page }, use) => {
    await use(new UserManagement(page));
  },
  loggedInPage: async ({ page }, use) => {
    const login = new LoginPage(page);
    await login.open();
    await login.login(credentials.valid.username, credentials.valid.password);
    const dashboard = new DashboardPage(page);
    await dashboard.expectLoaded();
    await use(dashboard);
  },
});

export { expect } from "@playwright/test";
