import { Page } from '@playwright/test'

export class ProductsPage {
  readonly page: Page

  constructor(page: Page) {
    this.page = page
  }

  async isAllProductsVisible() {
    await this.page.waitForSelector('h2:has-text("All Products")')
  }

  async isProductListVisible() {
    await this.page.waitForSelector('.features_items')
  }

  async clickFirstProduct() {
    await this.page.click('.features_items .product-image-wrapper:first-child a[href*="/product_details/"]')
  }

  async isProductDetailVisible() {
    await this.page.waitForSelector('.product-information')
  }

  async isProductNameVisible() {
    await this.page.waitForSelector('.product-information h2')
  }

  async isProductCategoryVisible() {
    await this.page.waitForSelector('.product-information p:has-text("Category")')
  }

  async isProductPriceVisible() {
    await this.page.waitForSelector('.product-information span span')
  }

  async isProductAvailabilityVisible() {
    await this.page.waitForSelector('.product-information p:has-text("Availability")')
  }

  async isProductConditionVisible() {
    await this.page.waitForSelector('.product-information p:has-text("Condition")')
  }

  async isProductBrandVisible() {
    await this.page.waitForSelector('.product-information p:has-text("Brand")')
  }
}