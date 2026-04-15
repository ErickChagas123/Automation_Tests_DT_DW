import { Page, expect } from '@playwright/test';

export class ContactPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async isGetInTouchVisible() {
    await expect(this.page.locator('h2:has-text("Get In Touch")')).toBeVisible();
  }

  async fillForm(name: string, email: string, subject: string, message: string) {
    await this.page.fill('input[data-qa="name"]', name);
    await this.page.fill('input[data-qa="email"]', email);
    await this.page.fill('input[data-qa="subject"]', subject);
    await this.page.fill('textarea[data-qa="message"]', message);
  }

  async uploadFile(filePath: string) {
    await this.page.setInputFiles('input[name="upload_file"]', filePath);
  }

  async submitAndConfirm() {
    // "Clica no OK" - Preparamos o Playwright para aceitar o confirm que o script dispara
    this.page.once('dialog', async dialog => {
      await dialog.accept();
    });

    await this.page.click('input[data-qa="submit-button"]');
  }
  async verifySuccessMessage() {
    // Verifica se a mensagem de sucesso que o script injeta está visível
    const success = this.page.locator('.alert-success');
    await expect(success).toBeVisible();
    await expect(success).toContainText('Success! Your details have been submitted successfully.');
  }
  async clickHomeButton() {
    // Clica no botão que o script injeta dentro do #form-section
    await this.page.click('#form-section a.btn-success');
  }
}