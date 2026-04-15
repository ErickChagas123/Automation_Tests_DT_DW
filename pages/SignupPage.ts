import { Page } from '@playwright/test'

export class SignupPage {
  readonly page: Page

  constructor(page: Page) {
    this.page = page
  }

  async isAccountInfoVisible() {
  // Fecha anúncio se aparecer
  try {
    await this.page.click('div[id="ad_position_box"] .btn-close', { timeout: 5000 })
  } catch {}
  
  await this.page.waitForSelector('input[data-qa="password"]', { timeout: 60000 })
}

  async selectTitle(title: string) {
    await this.page.check(`input[value="${title}"]`)
  }

  async fillPassword(password: string) {
    await this.page.fill('input[data-qa="password"]', password)
  }

  async selectBirthDay(day: string) {
    await this.page.selectOption('select[data-qa="days"]', day)
  }

  async selectBirthMonth(month: string) {
    await this.page.selectOption('select[data-qa="months"]', month)
  }

  async selectBirthYear(year: string) {
    await this.page.selectOption('select[data-qa="years"]', year)
  }

  async checkNewsletter() {
    await this.page.check('input#newsletter')
  }

  async checkSpecialOffers() {
    await this.page.check('input#optin')
  }

  async fillFirstName(firstName: string) {
    await this.page.fill('input[data-qa="first_name"]', firstName)
  }

  async fillLastName(lastName: string) {
    await this.page.fill('input[data-qa="last_name"]', lastName)
  }

  async fillCompany(company: string) {
    await this.page.fill('input[data-qa="company"]', company)
  }

  async fillAddress(address: string) {
    await this.page.fill('input[data-qa="address"]', address)
  }

  async fillAddress2(address2: string) {
    await this.page.fill('input[data-qa="address2"]', address2)
  }

  async selectCountry(country: string) {
    await this.page.selectOption('select[data-qa="country"]', country)
  }

  async fillState(state: string) {
    await this.page.fill('input[data-qa="state"]', state)
  }

  async fillCity(city: string) {
    await this.page.fill('input[data-qa="city"]', city)
  }

  async fillZipcode(zipcode: string) {
    await this.page.fill('input[data-qa="zipcode"]', zipcode)
  }

  async fillMobileNumber(mobileNumber: string) {
    await this.page.fill('input[data-qa="mobile_number"]', mobileNumber)
  }

  async clickCreateAccount() {
    await this.page.click('button[data-qa="create-account"]')
  }

  async isAccountCreated() {
    await this.page.waitForSelector('h2[data-qa="account-created"]')
  }

  async clickContinue() {
    await this.page.click('a[data-qa="continue-button"]')
  }
}