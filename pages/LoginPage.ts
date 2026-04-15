import { Page } from '@playwright/test'

export class LoginPage {
  readonly page: Page

  constructor(page: Page) {
    this.page = page
  }

  // Login
  async isLoginVisible() {
    await this.page.waitForSelector('h2:has-text("Login to your account")')
  }

  async fillEmail(email: string) {
    await this.page.fill('input[data-qa="login-email"]', email)
  }

  async fillPassword(password: string) {
    await this.page.fill('input[data-qa="login-password"]', password)
  }

  async clickLogin() {
    await this.page.click('button[data-qa="login-button"]')
  }

  async isLoggedIn(name: string) {
    const welcomeMessage = this.page.getByText(`Logged in as ${name}`);
    await welcomeMessage.waitFor({ state: 'visible' });
  }

  async clickLogout() {
    await this.page.click('a[href="/logout"]')
  }

  async clickDeleteAccount() {
    await this.page.click('a[href="/delete_account"]')
  }

  async isAccountDeleted() {
    await this.page.waitForSelector('h2[data-qa="account-deleted"]')
  }

  async clickContinueAfterDelete() {
    await this.page.click('a[data-qa="continue-button"]')
  }

  async getLoginError() {
    return this.page.locator('p:has-text("Your email or password is incorrect!")')
  }

  // Signup
  async isSignupVisible() {
    await this.page.waitForSelector('h2:has-text("New User Signup!")')
  }

  async fillSignupName(name: string) {
    await this.page.fill('input[data-qa="signup-name"]', name)
  }

  async fillSignupEmail(email: string) {
    await this.page.fill('input[data-qa="signup-email"]', email)
  }

  async clickSignup() {
    await this.page.click('button[data-qa="signup-button"]')
  }

  async getSignupError() {
    return this.page.locator('p:has-text("Email Address already exist!")')
  }
}