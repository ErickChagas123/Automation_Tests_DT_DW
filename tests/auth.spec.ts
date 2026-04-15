import { test, expect } from '@playwright/test'
import { HomePage } from '../pages/HomePage'
import { LoginPage } from '../pages/LoginPage'
import { SignupPage } from '../pages/SignupPage'
import { user, invalidUser } from '../fixtures/userData'

test.describe('Authentication', () => {

  test('TC1 - Register User', async ({ page }) => {
    const homePage = new HomePage(page)
    const loginPage = new LoginPage(page)
    const signupPage = new SignupPage(page)

    await homePage.navigate()
    await homePage.isVisible()
    await homePage.clickSignupLogin()

    await loginPage.isSignupVisible()
    await loginPage.fillSignupName(user.name)
    await loginPage.fillSignupEmail(user.email)
    await loginPage.clickSignup()

    await signupPage.isAccountInfoVisible()
    await signupPage.selectTitle(user.title)
    await signupPage.fillPassword(user.password)
    await signupPage.selectBirthDay(user.birthDay)
    await signupPage.selectBirthMonth(user.birthMonth)
    await signupPage.selectBirthYear(user.birthYear)
    await signupPage.checkNewsletter()
    await signupPage.checkSpecialOffers()
    await signupPage.fillFirstName(user.firstName)
    await signupPage.fillLastName(user.lastName)
    await signupPage.fillCompany(user.company)
    await signupPage.fillAddress(user.address)
    await signupPage.fillAddress2(user.address2)
    await signupPage.selectCountry(user.country)
    await signupPage.fillState(user.state)
    await signupPage.fillCity(user.city)
    await signupPage.fillZipcode(user.zipcode)
    await signupPage.fillMobileNumber(user.mobileNumber)
    await signupPage.clickCreateAccount()

    await signupPage.isAccountCreated()
    await signupPage.clickContinue()

    await loginPage.isLoggedIn(user.name)
    await loginPage.clickDeleteAccount()
    await loginPage.isAccountDeleted()
    await loginPage.clickContinueAfterDelete()
  })

  test('TC2 - Login User with correct credentials', async ({ page }) => {
    const homePage = new HomePage(page)
    const loginPage = new LoginPage(page)
    const signupPage = new SignupPage(page)

    await homePage.navigate()
    await homePage.clickSignupLogin()
    await loginPage.fillSignupName(user.name)
    await loginPage.fillSignupEmail(user.email)
    await loginPage.clickSignup()
    
    await signupPage.fillPassword(user.password)
    await signupPage.fillFirstName(user.firstName)
    await signupPage.fillLastName(user.lastName)
    await signupPage.fillAddress(user.address)
    await signupPage.selectCountry(user.country)
    await signupPage.fillState(user.state)
    await signupPage.fillCity(user.city)
    await signupPage.fillZipcode(user.zipcode)
    await signupPage.fillMobileNumber(user.mobileNumber)
    await signupPage.clickCreateAccount()
    await signupPage.clickContinue()

    await loginPage.clickLogout() 
    await homePage.clickSignupLogin()

    await loginPage.isLoginVisible()
    await loginPage.fillEmail(user.email)
    await loginPage.fillPassword(user.password)
    await loginPage.clickLogin()

    await loginPage.isLoggedIn(user.name)
    await loginPage.clickDeleteAccount()
    await loginPage.isAccountDeleted()
})

  test('TC3 - Login User with incorrect credentials', async ({ page }) => {
    const homePage = new HomePage(page)
    const loginPage = new LoginPage(page)

    await homePage.navigate()
    await homePage.isVisible()
    await homePage.clickSignupLogin()

    await loginPage.isLoginVisible()
    await loginPage.fillEmail(invalidUser.email)
    await loginPage.fillPassword(invalidUser.password)
    await loginPage.clickLogin()

    const errorMessage = await loginPage.getLoginError()
    await expect(errorMessage).toBeVisible()
  })

  test('TC4 - Logout User', async ({ page }) => {
    const homePage = new HomePage(page)
    const loginPage = new LoginPage(page)
    const signupPage = new SignupPage(page)

    await homePage.navigate()
    await homePage.isVisible() // <-- Coloque aqui
    await homePage.clickSignupLogin()
    
    await loginPage.fillSignupName(user.name)
    await loginPage.fillSignupEmail(user.email)
    await loginPage.clickSignup()

    await signupPage.fillPassword(user.password)
    await signupPage.fillFirstName(user.firstName)
    await signupPage.fillLastName(user.lastName)
    await signupPage.fillAddress(user.address)
    await signupPage.selectCountry(user.country)
    await signupPage.fillState(user.state)
    await signupPage.fillCity(user.city)
    await signupPage.fillZipcode(user.zipcode)
    await signupPage.fillMobileNumber(user.mobileNumber)
    await signupPage.clickCreateAccount()
    await signupPage.clickContinue()

    await loginPage.isLoggedIn(user.name)
    
    await loginPage.clickLogout()
    
    await loginPage.isLoginVisible()
  })

  test('TC5 - Register User with existing email', async ({ page }) => {
    const homePage = new HomePage(page)
    const loginPage = new LoginPage(page)

    await homePage.navigate()
    await homePage.isVisible()
    await homePage.clickSignupLogin()

    await loginPage.isSignupVisible()
    await loginPage.fillSignupName('Erick')
    await loginPage.fillSignupEmail('gasokil135@spotshops.com')
    await loginPage.clickSignup()

    await expect(page.getByText('Email Address already exist!')).toBeVisible()
  })
})