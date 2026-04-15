import { Page } from '@playwright/test'

export class HomePage {
  readonly page: Page
  readonly url = 'https://automationexercise.com'

  constructor(page: Page) {
    this.page = page
  }

  async navigate() {
  await this.page.goto(this.url, { waitUntil: 'domcontentloaded' })
  }

  async isVisible() {
    return this.page.url() === this.url + '/'
  }

  async clickSignupLogin() {
    await this.page.click('a[href="/login"]')
  }

  async clickContactUs() {
    await this.page.click('a[href="/contact_us"]')
  }

  async clickTestCases() {
    await this.page.click('a[href="/test_cases"]')
  }

  async clickProducts() {
    await this.page.click('a[href="/products"]')
  }

  async isTestCasesPageVisible() {
  await this.page.waitForSelector('h2:has-text("Test Cases")')
  }
}