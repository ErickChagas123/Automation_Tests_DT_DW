import { test, expect } from '@playwright/test'
import { HomePage } from '../pages/HomePage'
import { ContactPage } from '../pages/ContactPage'
import { ProductsPage } from '../pages/ProductsPage'
import { user } from '../fixtures/userData'
import path from 'path'

test.describe('Features', () => {

  test('TC6 - Contact Us Form', async ({ page }) => {
  await page.goto('https://automationexercise.com', { waitUntil: 'domcontentloaded' })

  await page.getByRole('link', { name: 'Contact us' }).click()

  await page.fill('input[name="name"]', 'Erick')
  await page.fill('input[name="email"]', 'erick@test.com')
  await page.fill('input[name="subject"]', 'Teste')
  await page.fill('textarea[name="message"]', 'Mensagem de teste')

  await page.setInputFiles(
    'input[type="file"]',
    path.resolve(__dirname, '../fixtures/testFile.txt')
  )

  page.on('dialog', async dialog => {
    expect(dialog.message()).toContain('successfully')
    await dialog.accept()
  })

  await page.getByRole('button', { name: 'Submit' }).click()

  await page.getByRole('link', { name: 'Home' }).click()
  await expect(page).toHaveURL(/automationexercise/)
})

  test('TC7 - Verify Test Cases Page', async ({ page }) => {
    const homePage = new HomePage(page)

    await homePage.navigate()
    await homePage.isVisible()
    await homePage.clickTestCases()
    await homePage.isTestCasesPageVisible()
  })

test('TC8 - Verify All Products and product detail page', async ({ page }) => {
    const homePage = new HomePage(page)
    const productsPage = new ProductsPage(page)

    await homePage.navigate()
    await homePage.isVisible()
    await homePage.clickProducts()

    await productsPage.isAllProductsVisible()
    await productsPage.isProductListVisible()
    await productsPage.clickFirstProduct()

    await productsPage.isProductDetailVisible()
    await productsPage.isProductNameVisible()
    await productsPage.isProductCategoryVisible()
    await productsPage.isProductPriceVisible()
    await productsPage.isProductAvailabilityVisible()
    await productsPage.isProductConditionVisible()
    await productsPage.isProductBrandVisible()
  })
})